const CHAPTER_1 = [
  ['yanai', 'pickup', 'under'],
  ['yanai', 'give', 'kid:omer', 'ball'],
  ['omer', 'use', 'snackShelf', 'ball'],
  ['alma', 'use', 'dad', 'phone'],
  ['alma', 'pickup', 'snackFloor'],
  ['alma', 'walk', 'toBath'],
  ['alma', 'give', 'negev', 'snack'],
  ['alma', 'push', 'cabinet'],
  ['omer', 'walk', 'toBath'],
  ['omer', 'pull', 'cabinet'],
  ['omer', 'pickup', 'shampoo'],
  ['omer', 'use', 'bucket', 'shampoo'],
  ['omer', 'pull', 'bucket'],
];

const CHAPTER_2 = [
  ['yanai', 'use', 'pillow', 'tooth'], ['yanai', 'use', 'switch'], ['alma', 'pickup', 'coin'], ['alma', 'pickup', 'glasses'],
  ['alma', 'use', 'gumball', 'coin'], ['alma', 'open', 'toybox'], ['alma', 'pickup', 'flashlight'], ['omer', 'pickup', 'spinner'],
  ['alma', 'walk', 'toLanding'], ['alma', 'open', 'parents'], ['alma', 'pickup', 'stool'], ['alma', 'open', 'shower'], ['alma', 'open', 'robot'], ['alma', 'give', 'dad', 'glasses'],
  ['alma', 'walk', 'toLandingFromBath'], ['alma', 'pull', 'redBook'], ['alma', 'walk', 'toKidsRoom'], ['alma', 'use', 'chute', 'stool'],
  ['alma', 'walk', 'toLanding'], ['alma', 'walk', 'passage'], ['alma', 'pickup', 'umbrella'], ['alma', 'open', 'cupboard'], ['alma', 'walk', 'toKidsRoom'],
  ['alma', 'pull', 'fanCord'], ['omer', 'pickup', 'shoesFloor'],
  ['omer', 'walk', 'toLanding'], ['omer', 'pickup', 'vacuum'], ['omer', 'open', 'parents'], ['omer', 'give', 'dad', 'pen'], ['omer', 'walk', 'toLandingFromBath'],
  ['alma', 'map', 'kitchen'],
  ['alma', 'pickup', 'stoolBasket'], ['alma', 'use', 'fridge', 'stool'], ['alma', 'use', 'item:flashlight', 'batteries'],
  ['alma', 'use', 'pantry', 'flashlight'], ['alma', 'pickup', 'catFood'], ['alma', 'pickup', 'bread'], ['alma', 'pickup', 'slip'], ['alma', 'pickup', 'basket'],
  ['alma', 'give', 'negev', 'cheerios'], ['alma', 'use', 'negev', 'phone'], ['alma', 'give', 'negev', 'cheerios'], ['alma', 'use', 'sink', 'bottle'],
  ['alma', 'walk', 'toHall'], ['alma', 'use', 'bowl', 'catFood'], ['alma', 'pickup', 'keys'], ['alma', 'pickup', 'daycareBag'], ['alma', 'walk', 'toKitchenArch'],
  ['alma', 'open', 'fridge'], ['alma', 'pickup', 'milk'], ['alma', 'pickup', 'lunches'], ['alma', 'pickup', 'jam'],
  ['alma', 'use', 'item:milk', 'bottle'], ['alma', 'use', 'warmer', 'milkBottle'], ['alma', 'give', 'negev', 'milkBottle'],
  ['omer', 'map', 'kitchen'], ['alma', 'give', 'kid:omer', 'jam'], ['omer', 'open', 'item:jam'], ['omer', 'give', 'kid:alma', 'jam'],
  ['alma', 'use', 'item:bread', 'jam'], ['alma', 'use', 'item:lunches', 'sandwiches'],
  ['omer', 'use', 'item:spinner'], ['alma', 'give', 'negev', 'negevShoes'],
  ['alma', 'map', 'dadbath'], ['alma', 'give', 'dad', 'slip'], ['alma', 'map', 'hall'], ['alma', 'open', 'frontDoor'],
];

const CHAPTER_3 = [
  ['yanai', 'walk', 'toLanding3'], ['yanai', 'walk', 'toBedroom3'], ['yanai', 'open', 'curtains3'], ['yanai', 'pull', 'bed3'],
  ['yanai', 'pickup', 'chick3'], ['yanai', 'open', 'momDrawer3'], ['yanai', 'pickup', 'flashlight3'],
  ['yanai', 'look', 'slippers3'], ['yanai', 'talk', 'bathDoor3'], ['yanai', 'look', 'keyhole3'],
  ['yanai', 'walk', 'toLanding3b'], ['yanai', 'pull', 'redBook3'], ['yanai', 'walk', 'toKids3'],
  ['yanai', 'pickup', 'magicKit3'], ['yanai', 'open', 'magicKit3'], ['yanai', 'pickup', 'hatInKit3'],
  ['yanai', 'walk', 'toLanding3'], ['yanai', 'walk', 'stairsDown3'], ['yanai', 'walk', 'toKitchen3'],
  ['yanai', 'pickup', 'table3'], ['yanai', 'talk', 'mom3'], ['yanai', 'open', 'fridge3'], ['yanai', 'open', 'pantry3'],
  ['yanai', 'walk', 'toLaundry3'],
  ['yanai', 'open', 'washer3'], ['yanai', 'pickup', 'washerCloth3'], ['yanai', 'use', 'dryer3', 'wetTablecloth'], ['yanai', 'push', 'dryerButton3'],
  ['yanai', 'pickup', 'catWand3'], ['yanai', 'pull', 'filter3'], ['yanai', 'push', 'dryerButton3'],
  ['yanai', 'open', 'dryer3'], ['yanai', 'pickup', 'dryerCloth3'],
  ['yanai', 'pickup', 'catWand3'], ['yanai', 'use', 'item:magicHat', 'fluffy'], ['yanai', 'use', 'cat3', 'magicHat'], ['yanai', 'pickup', 'wand3'],
  ['yanai', 'walk', 'toKitchen3b'], ['yanai', 'use', 'table3', 'tablecloth'],
  ['yanai', 'walk', 'toHall3'], ['yanai', 'walk', 'hallStairs3'], ['yanai', 'walk', 'toBedroom3'],
  ['yanai', 'use', 'keyhole3', 'wand'], ['yanai', 'use', 'bathDoor3', 'newspaper'], ['yanai', 'use', 'keyhole3', 'wand'],
  ['yanai', 'pull', 'paperUnder3'], ['yanai', 'use', 'bathDoor3', 'bathKey'],
  ['alma', 'walk', 'toBedroom3b'], ['alma', 'walk', 'toBath3'],
  ['yanai', 'walk', 'toBedroom3b'], ['yanai', 'walk', 'toLanding3b'], ['yanai', 'walk', 'toKids3'],
  ['yanai', 'open', 'toybox3'], ['yanai', 'pickup', 'walkie3'], ['yanai', 'use', 'item:walkie'],
  ['yanai', 'walk', 'toLanding3'], ['yanai', 'walk', 'stairsDown3'], ['yanai', 'look', 'shoeRack3'], ['yanai', 'pickup', 'deskFan3'],
  ['yanai', 'walk', 'toKitchen3'], ['yanai', 'open', 'pantry3'],
  ['alma', 'walk', 'toBedroom3b'], ['alma', 'pickup', 'cord3'], ['alma', 'walk', 'toLanding3b'], ['alma', 'walk', 'stairsDown3'], ['alma', 'walk', 'toKitchen3'],
  ['yanai', 'give', 'kid:alma', 'wand'], ['alma', 'use', 'popcornBox3', 'wand'], ['alma', 'use', 'microwave3', 'popcornBag'],
  ['alma', 'give', 'kid:yanai', 'wand'], ['alma', 'give', 'kid:yanai', 'extensionCord'], ['yanai', 'use', 'item:deskFan', 'extensionCord'],
  ['yanai', 'use', 'item:magicHat', 'windupChick'], ['yanai', 'use', 'mom3', 'magicHat'], ['alma', 'use', 'microwave3', 'popcornBag'],
  ['alma', 'walk', 'toLaundry3'], ['alma', 'pickup', 'keyHook3'], ['alma', 'use', 'backDoor3', 'backKey'], ['alma', 'walk', 'toYard3'], ['alma', 'talk', 'treehouse3'],
  ['yanai', 'walk', 'toLaundry3'], ['yanai', 'walk', 'toYard3'], ['yanai', 'use', 'tree3', 'fanCord'],
  ['alma', 'use', 'yardFan3', 'popcorn'],
];

async function playInGame(chapters) {
  const errors = [];
  const log = [];
  addEventListener('error', e => errors.push(`${e.message} (line ${e.lineno})`));
  addEventListener('unhandledrejection', e => errors.push(String((e.reason && e.reason.stack) || e.reason)));
  const settings = ['music', 'voices', 'sounds'].map(k => [k, localStorage.getItem(k)]);
  if (!Sound.toggle()) Sound.toggle();
  if (!Sound.toggleSounds()) Sound.toggleSounds();
  if (Voice.on) Voice.toggle();
  for (const [k, v] of settings) {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, v);
  }
  const fast = setInterval(() => {
    if (G.busy) G.fast = true;
    frame(50);
  }, 4);
  const findSpot = (kid, id) => {
    if (id.startsWith('item:')) return itemSpot(id.slice(5));
    if (id.startsWith('kid:')) return kidSpot(id.slice(4));
    return SPOTS.find(s => s.id === id && s.room === actors[kid].room && (!s.when || s.when()));
  };
  const idle = async () => {
    while (G.busy) await new Promise(r => setTimeout(r, 5));
  };
  const results = [];
  try {
    for (const { chapter, steps, done } of chapters) {
      closeSettings();
      G.fast = true;
      await startGame(true, chapter);
      let failed = null;
      for (const [kid, verb, id, item] of steps) {
        await idle();
        if (S.active !== kid) await switchKid(kid);
        G.fast = true;
        if (verb === 'map') {
          await mapTravel(id);
        } else {
          const spot = findSpot(kid, id);
          if (!spot) {
            failed = `Chapter ${chapter}: nothing called "${id}" for ${kid} in the ${actors[kid].room}`;
            break;
          }
          await act(verb, spot, item);
        }
        await idle();
        log.push(`ch${chapter} ${kid}@${actors[kid].room} ${verb} ${id}${item ? ` + ${item}` : ''}`);
      }
      results.push({ chapter, ok: !failed && done(), why: failed || (done() ? '' : `Chapter ${chapter} did not reach its ending`) });
    }
  } catch (e) {
    errors.push(String(e.stack || e));
  } finally {
    clearInterval(fast);
  }
  return { results, errors, log };
}

const frame = document.getElementById('game');
frame.addEventListener('load', async () => {
  const w = frame.contentWindow;
  const chapters = [
    { chapter: 1, steps: CHAPTER_1, done: "() => G.mode === 'end' && S.chapter === 1" },
    { chapter: 2, steps: CHAPTER_2, done: "() => G.mode === 'end' && $('ending').className === 'done2'" },
    { chapter: 3, steps: CHAPTER_3, done: "() => S.almaFound && S.omerFound && S.team.includes('omer') && actors.omer.room === 'yard3' && S.popcorn === 'eaten'" },
  ];
  const code = `(${playInGame})([${chapters.map(c => `{chapter: ${c.chapter}, steps: ${JSON.stringify(c.steps)}, done: ${c.done}}`).join(',')}])`;
  const { results, errors, log } = await w.eval(code);
  const ok = !errors.length && results.length === chapters.length && results.every(r => r.ok);
  const status = document.getElementById('status');
  status.textContent = ok ? 'PASS: every chapter reaches its ending' : 'FAIL';
  status.className = ok ? 'pass' : 'fail';
  document.getElementById('summary').textContent = [
    ...results.map(r => `Chapter ${r.chapter}: ${r.ok ? 'ok' : `FAILED. ${r.why}`}`),
    ...errors.map(e => `Error: ${e}`),
  ].join('\n');
  document.getElementById('log').textContent = log.join('\n');
  document.title = ok ? 'PASS' : 'FAIL';
});
