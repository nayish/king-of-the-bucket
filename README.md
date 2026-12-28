# Family Madness

A small point-and-click adventure. Open `index.html` in a browser. There is nothing to install or build.

## Controls

- Click a verb, then a thing in the room. Click a kid's picture to switch to that kid.
- Right-click or double-click a thing to do the obvious action.
- To give something to another kid, choose Give, the item, then the kid.
- Keys: Q W E / A S D / Z X C for the verbs, 1 2 3 for the kids, H for a hint, Esc to skip.

## Where things are

| File | What to change there |
|---|---|
| `js/story.js` | Jokes, puzzles, hints, dialogue, the intro and the ending |
| `js/characters.js` | How the kids, Negev, Dad and the items look |
| `js/rooms.js` | The rooms and the title screen |
| `js/engine.js` | Walking, talking, clicking and the 1993 graphics mode |
| `js/audio.js` | Music, sound effects and playing the voices |
| `tools/make-voices.py` | Who sounds like what |

## Voices

Every line has a clip in `voice/`, made with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), a free voice model that runs on this Mac. The Voices button turns them off; the beeps come back instead.

After you add or change lines in `js/story.js`, `js/chapter2.js`, `js/chapter3.js` or `js/chapter3omer.js`, make the missing clips. It plays every chapter through to find every line, and only makes the clips that are missing:

```bash
python3 tools/make-voices.py
```

After you change a voice in the `CAST` list of `tools/make-voices.py`, remake that character's clips by name, like `python3 tools/make-voices.py omer dad`. A line without a clip plays beeps.

The game doesn't need `tools/kokoro`. You can delete its `node_modules` and `model` folders to free about 750 MB. To get them back, run `npm install` there; the model downloads again on the next run.
