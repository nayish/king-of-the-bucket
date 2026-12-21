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
  console, Math, Date, Promise, window: {}, document: anything, Path2D: anything, performance, Audio: anything, localStorage: anything, VOICE_CLIPS: {},
  innerWidth: 960, innerHeight: 600, devicePixelRatio: 1,
  requestAnimationFrame: () => 0, addEventListener: () => 0, setTimeout, setInterval: () => 0,
});
for (const file of ['draw', 'characters', 'rooms', 'outside', 'audio', 'engine', 'story', 'chapter2']) {
  vm.runInContext(fs.readFileSync(path.join(root, 'js', `${file}.js`), 'utf8'), context, { filename: `${file}.js` });
}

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
  const items = Object.keys(ITEM_INFO);
  const setUp = (state, k, seen) => {
    S = Object.assign(freshState(), state, { active: k, seen: {} }, { ducks: seen });
    actors = freshActors();
    for (const q of KIDS) actors[q].room = 'bath';
    S.seen = new Proxy({}, { get: () => seen, set: () => true });
  };
  for (const state of states) for (const k of KIDS) for (let seen = 0; seen < 4; seen++) {
    for (const spot of [...SPOTS, ...KIDS.filter(q => q !== k).map(kidSpot), ...items.map(itemSpot)]) {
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
    for (const hint of hintText()) await say(k, hint);
  }
  for (const k of KIDS) {
    for (const q of KIDS.filter(o => o !== k)) await say(k, inOtherRoom(q));
    setUp({ foam: true, fed: true }, k, 0);
    await finale(k);
  }
  await intro();
  return [...lines.values()];
})()`;

vm.runInContext(sweep, context).then(lines => {
  fs.writeFileSync(process.argv[2], JSON.stringify(lines, null, 1));
  const count = {};
  for (const l of lines) count[l.id] = (count[l.id] || 0) + 1;
  console.log(lines.length, count);
}).catch(e => {
  console.error(e);
  process.exit(1);
});
