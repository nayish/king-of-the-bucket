const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const anything = new Proxy(function stub() {}, {
  get: (_, key) => {
    if (key === Symbol.toPrimitive) return () => 0;
    if (key === Symbol.iterator) return function* none() {};
    return key === 'then' ? undefined : anything;
  },
  set: () => true,
  apply: () => anything,
  construct: () => anything,
});

const context = vm.createContext({
  console, Math, Date, Promise, JSON, URLSearchParams, location: { search: '' }, window: {}, document: anything, Path2D: anything, performance, Audio: anything, localStorage: anything, VOICE_CLIPS: {},
  innerWidth: 960, innerHeight: 600, devicePixelRatio: 1,
  requestAnimationFrame: () => 0, addEventListener: () => 0, setTimeout, setInterval: () => 0,
});
const load = file => vm.runInContext(fs.readFileSync(path.join(root, 'js', `${file}.js`), 'utf8'), context, { filename: `${file}.js` });
for (const file of ['draw', 'characters', 'rooms', 'outside', 'audio', 'engine', 'story', 'chapter2']) load(file);
vm.runInContext('var BEFORE_CHAPTER_3 = { items: Object.keys(ITEM_INFO), spots: SPOTS.length };', context);
for (const file of ['chapter3', 'chapter3omer']) load(file);

const testSource = fs.readFileSync(path.join(root, 'tests', 'playthrough.js'), 'utf8');
const stepsOf = name => testSource.slice(testSource.indexOf(`const ${name} = `) + `const ${name} = `.length, testSource.indexOf('];', testSource.indexOf(`const ${name} = `)) + 1);
const chapter2Steps = stepsOf('CHAPTER_2');
const chapter3Steps = stepsOf('CHAPTER_3');

const sweep = `(async () => {
  const lines = new Map();
  say = async (id, text) => text.split('|').forEach(part => lines.set(id + '|' + part, { id, text: part }));
  wait = tween = fadeTo = enterRoom = async () => {};
  walkTo = async () => true;
  converse = async (k, build) => {
    for (const o of build()) {
      await say(k, o.say);
      if (o.then) await o.then();
    }
  };
  const states = [];
  for (const snack of ['shelf', 'dad', 'floor', 'taken']) for (const ball of ['couch', 'taken']) states.push({ snack, ball });
  for (const holder of [null, ...KIDS]) states.push({ snack: 'taken', fed: true, holder });
  states.push({ snack: 'taken', fed: true, cabinet: true }, { snack: 'taken', fed: true, cabinet: true, shampoo: 'taken' });
  states.push({ snack: 'taken', fed: true, cabinet: true, shampoo: 'taken', foam: true });
  const items = BEFORE_CHAPTER_3.items;
  const setUp = (state, k, seen) => {
    S = Object.assign(freshState(), state, { active: k, seen: {} }, { ducks: seen });
    actors = freshActors();
    for (const q of KIDS) actors[q].room = 'bath';
    S.seen = new Proxy({}, { get: () => seen, set: () => true });
  };
  for (const state of states) for (const k of KIDS) for (let seen = 0; seen < 4; seen++) {
    for (const spot of [...SPOTS.slice(0, BEFORE_CHAPTER_3.spots), ...KIDS.filter(q => q !== k).map(kidSpot), ...items.map(itemSpot)]) {
      for (const [verb] of VERBS) {
        setUp(state, k, seen);
        await run(spot.on[verb] ?? DEFAULTS[verb], k);
      }
      for (const item of items) for (const way of ['give', 'useWith']) {
        setUp(state, k, seen);
        actors[k].inv.push(item);
        const on = spot.on[way] || {};
        await run(on[item] || on.any || DEFAULTS[way], k, item);
      }
    }
  }
  for (const state of states) for (const k of KIDS) for (const owner of [null, ...KIDS]) for (const item of ['snack', 'ball', 'shampoo']) {
    setUp(state, k, 0);
    if (owner) actors[owner].inv.push(item);
    const [soft, clear] = hintText();
    await say(k, soft);
    await say(k, clear);
    const middle = hintWhoAndWhere(clear);
    if (middle) await say(k, middle);
  }
  for (const k of KIDS) {
    for (const q of KIDS.filter(o => o !== k)) await say(k, inOtherRoom(q));
    setUp({ foam: true, fed: true }, k, 0);
    await finale(k);
  }
  await intro();

  enterRoom = async (a, room, x, y, face) => Object.assign(a, { room, x, y, face });
  const ROOMS2 = ['kids', 'landing', 'dadbath', 'hall', 'kitchen'];
  S = freshState2();
  actors = freshActors2();
  G.mode = 'play';
  await intro2();
  const snaps = [JSON.stringify({ S, actors })];
  for (const [kid, verb, id, item] of ${chapter2Steps}) {
    S.active = kid;
    G.busy = false;
    if (verb === 'map') await mapTravel(id);
    else {
      const spot = id.startsWith('item:') ? itemSpot(id.slice(5)) : id.startsWith('kid:') ? kidSpot(id.slice(4)) : SPOTS.find(s => s.id === id && s.room === actors[kid].room && (!s.when || s.when()));
      if (!spot) throw new Error('Chapter 2 step not found: ' + kid + ' ' + verb + ' ' + id);
      await act(verb, spot, item);
    }
    snaps.push(JSON.stringify({ S, actors }));
  }
  await ending2();
  const restore = (snap, k, room, seen) => {
    ({ S, actors } = JSON.parse(snap));
    S.active = k;
    if (room) actors[k].room = room;
    if (seen != null) S.seen = new Proxy({}, { get: () => seen, set: () => true });
    Object.assign(G, { busy: false, cutscene: false, mode: 'play' });
  };
  const spots2 = SPOTS.filter(s => ROOMS2.includes(s.room));
  let ITEMS_NOW = BEFORE_CHAPTER_3.items;
  const deep = new Set([0, Math.floor(snaps.length / 2), snaps.length - 1]);
  for (const [n, snap] of snaps.entries()) {
    for (const k of KIDS) {
      const seens = deep.has(n) ? [0, 1, 2, 3] : [0];
      for (const seen of seens) {
        for (const spot of spots2) {
          restore(snap, k, spot.room, seen);
          if (spot.when && !spot.when()) continue;
          for (const [verb] of VERBS) {
            restore(snap, k, spot.room, seen);
            await run(spot.on[verb] ?? DEFAULTS[verb], k);
          }
          for (const way of ['give', 'useWith']) {
            const on = spot.on[way] || {};
            for (const item of [...Object.keys(on).filter(i => i !== 'any' && ITEM_INFO[i]), 'phone']) {
              restore(snap, k, spot.room, seen);
              if (!actors[k].inv.includes(item)) actors[k].inv.push(item);
              await run(on[item] || on.any || DEFAULTS[way], k, item);
            }
          }
        }
        for (const item of ITEMS_NOW) {
          for (const [verb] of VERBS) {
            restore(snap, k, null, seen);
            if (!actors[k].inv.includes(item)) actors[k].inv.push(item);
            await run(itemSpot(item).on[verb] ?? DEFAULTS[verb], k);
          }
          const on = itemSpot(item).on.useWith || {};
          for (const other of Object.keys(on).filter(i => i !== 'any' && ITEM_INFO[i])) {
            restore(snap, k, null, seen);
            for (const i of [item, other]) if (!actors[k].inv.includes(i)) actors[k].inv.push(i);
            await run(on[other], k, other);
          }
        }
        for (const q of KIDS.filter(o => o !== k)) {
          for (const [verb] of VERBS) {
            restore(snap, k, null, seen);
            actors[q].room = actors[k].room;
            await run(kidSpot(q).on[verb] ?? DEFAULTS[verb], k);
          }
          for (const item of BEFORE_CHAPTER_3.items) {
            restore(snap, k, null, seen);
            actors[q].room = actors[k].room;
            if (!actors[k].inv.includes(item)) actors[k].inv.push(item);
            const on = kidSpot(q).on.give || {};
            await run(on[item] || on.any || DEFAULTS.give, k, item);
          }
          await say(k, inOtherRoom(q));
        }
      }
      restore(snap, k);
      const all = KIDS.flatMap(q => actors[q].inv);
      for (const q of KIDS) actors[q].inv = q === k ? all : [];
      for (const owners of ['as is', 'one kid']) {
        if (owners === 'as is') restore(snap, k);
        const [soft, clear] = hintText2();
        await say('dad', soft);
        await say('dad', clear);
        const middle = hintWhoAndWhere(clear);
        if (middle) await say('dad', middle);
        if (owners === 'as is') for (const q of KIDS) actors[q].inv = q === k ? all : [];
      }
    }
    restore(snap, 'alma');
    for (const m of [...MUTTERS, ...DAD_SHOUTS]) {
      const line = m();
      if (line) await say('dad', line);
    }
    for (const line of missingTasks()) await say('dad', line);
  }
  for (const line of Object.values(TIME_CALLS)) await say('dad', line);
  for (const [dadGlasses, dadPen] of [[false, false], [false, true], [true, false]]) {
    S = Object.assign(freshState2(), { dadGlasses, dadPen });
    await giveSlip('alma');
  }
  const ROOMS3 = Object.keys(ROOMS).filter(r => r.endsWith('3'));
  S = freshState3();
  actors = freshActors3();
  G.mode = 'play';
  await intro3();
  const snaps3 = [JSON.stringify({ S, actors })];
  for (const [kid, verb, id, item] of ${chapter3Steps}) {
    S.active = kid;
    G.busy = false;
    if (verb === 'map') await mapTravel(id);
    else {
      const spot = id.startsWith('item:') ? itemSpot(id.slice(5)) : id.startsWith('kid:') ? kidSpot(id.slice(4)) : SPOTS.find(s => s.id === id && s.room === actors[kid].room && (!s.when || s.when()));
      if (!spot) throw new Error('Chapter 3 step not found: ' + kid + ' ' + verb + ' ' + id);
      await act(verb, spot, item);
    }
    snaps3.push(JSON.stringify({ S, actors }));
  }
  const spots3 = SPOTS.filter(s => ROOMS3.includes(s.room));
  ITEMS_NOW = Object.keys(ITEM_INFO);
  const deep3 = new Set([0, Math.floor(snaps3.length / 2), snaps3.length - 1]);
  for (const [n, snap] of snaps3.entries()) {
    restore(snap, 'yanai');
    const team = KIDS.filter(k => S.team.includes(k));
    for (const k of team) {
      for (const seen of deep3.has(n) ? [0, 1, 2, 3] : [0]) {
        for (const spot of spots3) {
          restore(snap, k, spot.room, seen);
          if (spot.when && !spot.when()) continue;
          for (const [verb] of VERBS) {
            restore(snap, k, spot.room, seen);
            await run(spot.on[verb] ?? DEFAULTS[verb], k);
          }
          for (const way of ['give', 'useWith']) {
            const on = spot.on[way] || {};
            for (const item of Object.keys(on).filter(i => i !== 'any' && ITEM_INFO[i])) {
              restore(snap, k, spot.room, seen);
              if (!actors[k].inv.includes(item)) actors[k].inv.push(item);
              await run(on[item] || on.any || DEFAULTS[way], k, item);
            }
          }
        }
        for (const item of ITEMS_NOW) {
          for (const [verb] of VERBS) {
            restore(snap, k, null, seen);
            if (!actors[k].inv.includes(item)) actors[k].inv.push(item);
            await run(itemSpot(item).on[verb] ?? DEFAULTS[verb], k);
          }
          const on = itemSpot(item).on.useWith || {};
          for (const other of Object.keys(on).filter(i => i !== 'any' && ITEM_INFO[i])) {
            restore(snap, k, null, seen);
            for (const i of [item, other]) if (!actors[k].inv.includes(i)) actors[k].inv.push(i);
            await run(on[other], k, other);
          }
        }
        for (const q of team.filter(o => o !== k)) {
          for (const [verb] of VERBS) {
            restore(snap, k, null, seen);
            actors[q].room = actors[k].room;
            await run(kidSpot(q).on[verb] ?? DEFAULTS[verb], k);
          }
          await say(k, inOtherRoom(q));
        }
      }
      restore(snap, k);
      for (let call = 0; call < 4; call++) await callOmer(k);
      restore(snap, k);
      const [soft, clear] = hintText3();
      await say(k, soft);
      await say(k, clear);
      const middle = hintWhoAndWhere(clear);
      if (middle) await say(k, middle);
    }
  }
  return [...lines.values()];
})()`;

function linesInCode(found) {
  const spoken = new Set(found.map(l => l.text));
  const extra = [];
  const add = (id, text) => {
    if (spoken.has(text) && found.some(l => l.id === id && l.text === text)) return;
    if (extra.some(l => l.id === id && l.text === text)) return;
    extra.push({ id, text });
  };
  const names = KIDS_OF_STORY.map(k => vm.runInContext('NAMES', context)[k]);
  for (const file of ['story', 'chapter2', 'chapter3', 'chapter3omer', 'engine']) {
    const src = fs.readFileSync(path.join(root, 'js', `${file}.js`), 'utf8');
    const literal = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;
    let m;
    while ((m = literal.exec(src))) {
      const raw = (m[1] ?? m[2] ?? m[3]).replace(/\\(['"])/g, '$1');
      if (!/[a-z]/i.test(raw) || !/\s/.test(raw) || !/[.!?]["']?$/.test(raw.trim())) continue;
      const before = src.slice(Math.max(0, m.index - 160), m.index);
      if (/(text: |textContent = |return )$/.test(before) && !/say\([^)]*$/.test(before)) continue;
      const fn = [...src.slice(0, m.index).matchAll(/\n(?:async )?function (\w+)\(/g)].pop();
      const named = before.match(/(?:say|textMessage)\(\s*'(\w+)',\s*$/);
      const who = named ? [named[1]] : fn && fn[1] === 'hintText2' ? ['dad'] : KIDS_OF_STORY;
      let texts = [raw];
      if (m[3] != null && raw.includes('${')) {
        if (raw.replace(/\$\{NAMES\[[^\]]+\]\}/g, '').includes('${')) continue;
        texts = names.map(n => raw.replace(/\$\{NAMES\[[^\]]+\]\}/g, n));
      }
      for (const text of texts) for (const part of text.split('|')) for (const id of who) add(id, part);
    }
  }
  return extra.filter(l => !spoken.has(l.text) || !found.some(f => f.text === l.text));
}

const KIDS_OF_STORY = ['alma', 'omer', 'yanai'];

vm.runInContext(sweep, context).then(found => {
  const lines = [...found, ...linesInCode(found)];
  fs.writeFileSync(process.argv[2], JSON.stringify(lines, null, 1));
  const count = {};
  for (const l of lines) count[l.id] = (count[l.id] || 0) + 1;
  console.log(lines.length, count);
}).catch(e => {
  console.error(e);
  process.exit(1);
});
