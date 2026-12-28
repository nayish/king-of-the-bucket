"""Makes voice/*.m4a and js/voices.js from the game's lines with the Kokoro voice model.

Set up once: cd tools/kokoro && npm install
Run:         python3 tools/make-voices.py            every line that has no clip yet
             python3 tools/make-voices.py omer dad   every line of these characters, again
"""
import array
import json
import math
import random
import re
import subprocess
import sys
import tempfile
import time
import wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RATE = 24000
FRAMES_PER_SECOND = 12

# voice: a Kokoro voice (the list is in its model card). size: above 1 is smaller and younger, below 1 is bigger and older.
# tempo: 1 is the voice's normal pace.
CAST = {
    'alma': {'voice': 'af_heart', 'size': 1.08, 'tempo': 1.0},
    'omer': {'voice': 'am_fenrir', 'size': 1.32, 'tempo': 1.06},
    'yanai': {'voice': 'af_bella', 'size': 1.36, 'tempo': 0.98},
    'negev': {'voice': 'af_aoede', 'size': 1.6, 'tempo': 0.9},
    'dad': {'voice': 'am_michael', 'size': 0.92, 'tempo': 0.78},
    'mom': {'voice': 'af_bella', 'size': 1.1, 'tempo': 0.94},
}

SPOKEN = [
    (r'\bkastle\b', 'castle'), (r'\balowd\b', 'allowed'), (r'\bthwough\b', 'frew'), (r'\bche+se\b', 'cheese'),
    (r'\bgo+al\b', 'goal'), (r'\bmo+m\b', 'mom'), (r'\bhe+a+ve\b', 'heave'), (r'\bstu+ck\b', 'stuck'),
    (r'\bhn+gh?\b', 'hungh'), (r'\byes+\b', 'yes'), (r'\bwho+sh\b', 'whoosh'), (r'\boo+h\b', 'ooh'),
    (r'\bmm+\b', 'hum'), (r'\bcont\.\.\.', 'cont'), (r'\bz+\b', ''),
]


def key_of(text):
    h = 2166136261
    for unit in array.array('H', text.encode('utf-16-le')):
        h = ((h ^ unit) * 16777619) & 0xFFFFFFFF
    return f'{h:08x}'


LETTERS = [(r'\bRIP\b', 'R. I. P.')]
HISS = re.compile(r'\s*HS{2,}!\s*')


def spoken(text):
    for old, new in LETTERS:
        text = re.sub(old, new, text)
    text = text.replace('*', '')
    words = re.sub(r"\b[A-Z][A-Z']+\b", lambda m: m[0].lower(), text)
    for old, new in SPOKEN:
        words = re.sub(old, new, words, flags=re.I)
    words = words.replace('"', '').replace("'child", 'child')
    return re.sub(r'(\.\.\.\s*)+', '... ', words).strip()


MOVIE_WHEE = re.compile(r'WHE{3,}!')
WHEE_STRETCH = 7.5


def local_period(sound, center, low=70, high=200):
    seg = sound[max(0, center - 400):center + 400]
    best, lag_best = -1e18, low
    for lag in range(low, high):
        n = len(seg) - lag
        if n <= 0:
            break
        c = sum(seg[i] * seg[i + lag] for i in range(0, n, 2)) / n
        if c > best:
            best, lag_best = c, lag
    return lag_best


def stretch_end(sound, factor):
    frame = 240
    energy = [math.sqrt(sum(v * v for v in sound[i:i + frame]) / frame) for i in range(0, len(sound) - frame, frame)]
    top = max(energy)
    peak = energy.index(top)
    voiced_end = max(i for i, e in enumerate(energy) if e > top * 0.12) * frame
    a = (peak + 3) * frame
    marks = []
    m = max(range(a, a + 200), key=lambda i: sound[i])
    while m < voiced_end:
        period = local_period(sound, m)
        marks.append((m, period))
        nxt = m + period
        m = max(range(nxt - period // 6, nxt + period // 6), key=lambda i: sound[i])
    start = marks[0][0]
    total = int((marks[-1][0] - start) * factor)
    out = [0.0] * (total + 800)
    t, k = 0.0, 0
    while t < total:
        pointer = start + t / factor
        while k + 1 < len(marks) and marks[k + 1][0] <= pointer:
            k += 1
        pos, period = marks[k]
        for i in range(2 * period):
            out[int(t) + i] += sound[pos - period + i] * (0.5 - 0.5 * math.cos(math.pi * i / period))
        t += period
    head = sound[:start]
    fade = marks[0][1]
    body = out[:total + marks[-1][1]]
    for i in range(fade):
        q = i / fade
        body[i] = body[i] * q + head[len(head) - fade + i] * (1 - q)
    result = head[:len(head) - fade] + body
    for i in range(len(result) - 2400, len(result)):
        result[i] *= (len(result) - i) / 2400
    peak_level = max(abs(v) for v in result)
    return [v * 27000 / peak_level for v in result]


def hiss():
    noise = random.Random(11)
    out, last = [], 0.0
    length = int(0.75 * RATE)
    for i in range(length):
        q = i / length
        white = noise.uniform(-1, 1)
        bright = white - last
        last = white
        envelope = min(1, q / 0.06) * (1 - q) ** 0.8
        out.append(bright * envelope * 9000)
    return [0.0] * int(0.08 * RATE) + out + [0.0] * int(0.12 * RATE)


def trimmed(sound):
    loud = [i for i, v in enumerate(sound) if abs(v) > 500]
    if not loud:
        return []
    return sound[max(0, loud[0] - 500):loud[-1] + 1800]


def snore():
    noise = random.Random(7)
    out, low = [], 0.0
    for start, length, pitch in [(0.1, 0.95, 52), (1.25, 0.8, 0)]:
        out += [0.0] * (int(start * RATE) - len(out))
        for i in range(int(length * RATE)):
            t = i / RATE
            low += (noise.uniform(-1, 1) - low) * (0.09 if pitch else 0.3)
            flutter = (0.5 + 0.5 * math.sin(2 * math.pi * (pitch or 1) * t)) ** 3 if pitch else 0.35
            out.append(low * flutter * math.sin(math.pi * t / length) ** 1.5 * (2.6 if pitch else 0.7))
    return [v * 9000 for v in out]


def plan(line):
    who, text = line['id'], line['text']
    cast = CAST[who]
    shout = bool(re.search(r'[A-Z]{3,}', text)) and text == text.upper()
    size = cast['size'] * (1.05 if shout and who != 'dad' else 1)
    stretched = re.search(r'([A-Za-z])\1\1', text) and not re.search(r'mmm|zzz', text, re.I)
    tempo = cast['tempo'] * (0.75 if stretched else 1.3 if shout and who == 'dad' else 1)
    job = {'key': f'{who}-{key_of(text)}', 'who': who, 'text': text, 'words': spoken(text), 'voice': cast['voice'], 'size': size, 'speed': max(0.5, tempo / size)}
    if HISS.search(text):
        parts = HISS.split(text)
        base = dict(job)
        job['pieces'] = []
        for n, part in enumerate(parts):
            if n:
                job['pieces'].append(None)
            if part.strip():
                job['pieces'].append({**base, 'key': f"{base['key']}.{n}", 'words': spoken(part)})
    if MOVIE_WHEE.fullmatch(text):
        job.update(words='Wee!', speed=1.15, size=cast['size'], whee=True)
    return job


def finish(job, folder):
    key, text, size = job['key'], job['text'], job['size']
    raw = folder / f'{key}.wav'
    if job.get('pieces'):
        sound = []
        for piece in job['pieces']:
            sound += hiss() if piece is None else trimmed(array.array('h', (folder / f"{piece['key']}.pcm").read_bytes()).tolist())
    else:
        sound = trimmed(array.array('h', (folder / f'{key}.pcm').read_bytes()).tolist())
    if not sound:
        raise RuntimeError(f'silent clip: {job}')
    peak = max(abs(v) for v in sound)
    sound = [v * 27000 / peak for v in sound]
    if 'zzz' in text:
        sound += snore()
    if job.get('whee'):
        sound = stretch_end(sound, WHEE_STRETCH)
    frame_rate = round(RATE * size)
    step = frame_rate / FRAMES_PER_SECOND
    levels = []
    for n in range(math.ceil(len(sound) / step)):
        part = sound[int(n * step):int((n + 1) * step)]
        levels.append(math.sqrt(sum(v * v for v in part) / max(1, len(part))))
    top = max(levels)
    with wave.open(str(raw), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(frame_rate)
        w.writeframes(array.array('h', (int(max(-32000, min(32000, v))) for v in sound)).tobytes())
    subprocess.run(['afconvert', '-f', 'm4af', '-d', f'aac@{RATE}', '-b', '48000', str(raw), str(ROOT / 'voice' / f'{key}.m4a')], check=True)
    return key, ''.join(str(min(9, round(v / top * 9))) for v in levels)


def main():
    chosen = sys.argv[1:]
    listing = ROOT / 'js' / 'voices.js'
    (ROOT / 'voice').mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        subprocess.run(['node', str(ROOT / 'tools' / 'collect-lines.js'), str(folder / 'lines.json')], check=True)
        lines = json.loads((folder / 'lines.json').read_text())
        wanted = {f"{l['id']}-{key_of(l['text'])}" for l in lines}
        clips = json.loads(listing.read_text().split('VOICE_CLIPS = ', 1)[1].rstrip().rstrip(';')) if listing.exists() else {}
        missing = lambda l: l['id'] in CAST and f"{l['id']}-{key_of(l['text'])}" not in clips
        jobs = [plan(l) for l in lines if (l['id'] in chosen if chosen else missing(l))]
        print(f'{len(jobs)} clips to make')
        spoken_jobs = [p for job in jobs for p in (job.get('pieces') or [job]) if p]
        (folder / 'jobs.json').write_text(json.dumps(spoken_jobs))
        subprocess.run(['node', str(ROOT / 'tools' / 'kokoro' / 'speak.mjs'), str(folder / 'jobs.json'), tmp], check=True)
        with ThreadPoolExecutor(6) as pool:
            clips.update(pool.map(lambda job: finish(job, folder), jobs))
    clips = {k: clips[k] for k in sorted(clips) if k in wanted}
    for old in (ROOT / 'voice').glob('*.m4a'):
        if old.stem not in clips:
            old.unlink()
    listing.write_text(f'const VOICE_VERSION = {int(time.time())};\nconst VOICE_CLIPS = {json.dumps(clips, indent=0)};\n')
    print(f'{len(clips)} clips, {len(wanted) - len(clips)} lines without one')


if __name__ == '__main__':
    main()
