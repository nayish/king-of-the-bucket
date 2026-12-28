const CHATS3 = {
  'alma>yanai': [['Yanai, where would Omer hide?', 'Somewhere with snacks. Always snacks.'], ['How did you open the bathroom door?', 'A magician never tells.|...A newspaper and a wand.']],
  'yanai>alma': [['Alma, what is your book about?', 'A girl who hides in a library for a whole summer.|It is research.'], ['Alma, are you taller than the fridge?', 'Not yet. Give me two years.']],
  'alma>omer': [['Omer, Negev could be anywhere.', 'Then we look everywhere. Starting with the snacks.']],
  'omer>alma': [['Alma, how did you find me?', 'Yanai did. With popcorn. You are very easy, Omer.']],
  'omer>yanai': [['Yanai, how did you know the password?', 'You SHOUTED it.']],
  'yanai>omer': [['Omer, you owe me five shekels.', 'I owe you NOTHING. I gave you popcorn smell.|...Wait. That is backwards.']],
};

const OMER_WINDOW = [800, 92, 80, 60];
const OMER_LADDER_X = 975;
const YARD_FAN = [820, 352];
const YARD_POPCORN = [880, 354];
const YARD_SOCKET = [168, 246];

const bounceOut = q => {
  if (q < 1 / 2.75) return 7.5625 * q * q;
  if (q < 2 / 2.75) return 7.5625 * (q -= 1.5 / 2.75) * q + 0.75;
  if (q < 2.5 / 2.75) return 7.5625 * (q -= 2.25 / 2.75) * q + 0.9375;
  return 7.5625 * (q -= 2.625 / 2.75) * q + 0.984375;
};

function drawDeskFan(c, spin, turn = 0) {
  poly(c, [-18, 0, 18, 0, 14, -7, -14, -7], '#5c6a80', INK, 2);
  limb(c, [0, -7, 0, -30], 5, '#7a889e');
  at(c, 0, -46, () => {
    oval(c, 0, 0, 23, 23, 'rgba(200,226,246,.45)', INK, 2.2);
    for (let i = 0; i < 3; i++) at(c, 0, 0, () => path(c, 'M0,0 C6,-7 17,-9 19,0 C15,5 6,5 0,0Z', '#7fd0f0', INK, 1.4), 1, 1, spin + (i * TAU) / 3);
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8;
      line(c, [Math.cos(a) * 5, Math.sin(a) * 5, Math.cos(a) * 22, Math.sin(a) * 22], 'rgba(42,20,48,.35)', 1);
    }
    oval(c, 0, 0, 12, 12, null, 'rgba(42,20,48,.3)', 1);
    oval(c, 0, 0, 4.5, 4.5, '#e2503f', INK, 1.4);
  }, 1 - Math.min(0.5, Math.abs(turn) * 0.5), 1, turn);
}

function drawCordCoil(c) {
  for (const [x, y] of [[-6, 2], [0, 0], [6, 2]]) oval(c, x, y, 13, 8, null, INK, 6);
  for (const [x, y] of [[-6, 2], [0, 0], [6, 2]]) oval(c, x, y, 13, 8, null, '#ff9b3d', 3.4);
  poly(c, [14, -2, 24, -4, 25, 4, 15, 6], '#fff6dc', INK, 1.6);
  for (const y of [-2, 2]) line(c, [25, y, 30, y], INK, 1.6);
}

function drawPopcornBag(c, popped) {
  if (popped) {
    path(c, 'M-16,16 L-19,-10 L19,-10 L16,16Z', '#fff6dc', INK, 2);
    for (let x = -16; x < 16; x += 8) poly(c, [x, -9, x + 4, -9, x + 3, 15, x - 1, 15], 'rgba(226,80,63,.75)', null);
    curls(c, [[-12, -14, 7], [-3, -18, 8], [7, -16, 7], [14, -12, 6], [0, -24, 6]], '#fffbe6', '#ffe08a');
    return;
  }
  path(c, 'M-16,14 L-16,-12 L16,-12 L16,14Z', '#fff6dc', INK, 2);
  poly(c, [-16, -12, 16, -12, 14, -6, -14, -6], '#e8dcc0', INK, 1.4);
  c.font = `bold 9px ${FONT}`;
  c.textAlign = 'center';
  c.fillStyle = '#e2503f';
  c.fillText('POP', 0, 6);
}

Object.assign(ITEMS, {
  walkie(c) {
    limb(c, [8, -12, 10, -28], 3, '#2a2440');
    oval(c, 10, -29, 2.6, 2.6, '#e2503f', INK, 1.2);
    poly(c, [-11, -14, 13, -14, 13, 20, -11, 20], lin(c, 0, -14, 0, 20, '#ffd23e', '#e8a23a'), INK, 2.2);
    poly(c, [-6, -9, 8, -9, 8, 3, -6, 3], '#2a2440', INK, 1.4);
    for (const y of [-6, -3, 0]) line(c, [-4, y, 6, y], '#7a889e', 1);
    oval(c, 1, 11, 4, 4, '#e2503f', INK, 1.4);
  },
  deskFan(c) {
    at(c, 0, 18, () => drawDeskFan(c, 0.4), 0.72);
  },
  extensionCord(c) {
    at(c, -4, 0, () => drawCordCoil(c));
  },
  fanCord(c) {
    at(c, -6, 18, () => drawDeskFan(c, 0.4), 0.66);
    at(c, 8, 12, () => drawCordCoil(c), 0.6);
  },
  backKey(c) {
    ITEMS.keys(c);
  },
  popcornBag(c) {
    drawPopcornBag(c, false);
  },
  popcorn(c) {
    drawPopcornBag(c, true);
  },
});

Object.assign(ITEM_INFO, {
  walkie: {
    name: 'walkie-talkie',
    on: {
      look: { all: 'Our walkie-talkie. Omer took the other one. Of course he did.' },
      use: k => callOmer(k),
      talk: k => callOmer(k),
    },
  },
  deskFan: {
    name: "Dad's fan",
    on: {
      look: { all: "Dad's desk fan. The cord is very short. Dad says that is a safety feature." },
      use: { all: 'It needs a plug. And a reason.' },
      useWith: { extensionCord: joinFanAndCord },
    },
  },
  extensionCord: {
    name: 'extension cord',
    on: {
      look: { all: 'A long orange extension cord. It can reach anywhere. Even outside.' },
      useWith: { deskFan: joinFanAndCord },
    },
  },
  fanCord: {
    name: 'fan with a long cord',
    on: { look: { all: "Dad's fan, plugged into a very long cord. It can blow anywhere now." } },
  },
  backKey: {
    name: 'back door key',
    on: { look: { all: 'The key to the back door. The door to the YARD.' } },
  },
  popcornBag: {
    name: 'popcorn',
    on: {
      look: { all: 'Microwave popcorn. Flat now. Puffy later.' },
      open: { all: 'If I open it now, I get a lap full of corn. Raw corn.' },
    },
  },
  popcorn: {
    name: 'hot popcorn',
    on: {
      look: { all: 'Hot, salty popcorn. It smells AMAZING. Omer would do anything for this.' },
      use: { alma: 'I am not eating it. It is bait.', yanai: 'One piece... no. It is bait. Bait is not for eating.' },
    },
  },
});

ITEM_INFO.windupChick.on.useWith = { magicHat: loadChick };
ITEM_INFO.magicHat.on.useWith = { ...ITEM_INFO.magicHat.on.useWith, windupChick: loadChick };

function drawHatChick(c) {
  if (!S.hatChick) return;
  at(c, 2, -24, () => drawWindupChick(c, 0), 0.55);
}

const drawHatItem = ITEMS.magicHat;
ITEMS.magicHat = c => {
  drawHatItem(c);
  drawHatChick(c);
};

async function loadChick(k) {
  if (S.hatLoaded) return say(k, 'Fluffy is in there. The hat is full.');
  lose(k, 'windupChick');
  const a = active();
  const x = a.x + 50 * a.face;
  const y = a.y - 10;
  Sound.play('crank');
  await tween(600, q => {
    G.flying = { id: 'windupChick', x: x + Math.sin(q * 6) * 4, y: y - Math.abs(Math.sin(q * Math.PI * 4)) * 10, r: 0, s: 0.9 };
  });
  await tween(260, q => {
    G.flying = { id: 'windupChick', x, y, r: q * 1.6 * a.face, s: 0.9 };
  });
  Sound.play('thud');
  await say(k, 'It fell over. It ALWAYS falls over.');
  await tween(380, q => {
    G.flying = { id: 'windupChick', x: lerp(x, a.x + 30 * a.face, q), y: lerp(y, a.y - 110, q) - Math.sin(q * Math.PI) * 40, r: 1.6 * a.face * (1 - q), s: 0.9 - q * 0.3 };
  });
  G.flying = null;
  S.hatChick = true;
  renderInventory();
  return say(k, 'In the hat you go. When I say the magic word, out it hops.');
}

async function joinFanAndCord(k) {
  lose(k, 'deskFan');
  lose(k, 'extensionCord');
  gain(k, 'fanCord');
  return say(k, 'Fan plus a very long cord. Now it can blow anywhere.');
}

async function overWalkie(k, lines) {
  const a = actors[k];
  Sound.play('buzz');
  actors.omer.behind = { room: a.room, x: a.x + 70 * a.face, y: a.y - 250 };
  a.hold = 'walkie';
  a.pose = 'talkie';
  G.walkieFrom = k;
  try {
    for (const [who, text] of lines) {
      if (who === 'omer') Sound.play('buzz');
      await say(who, text);
    }
  } finally {
    actors.omer.behind = { room: 'yard3', x: 840, y: 60, lookUp: true };
    a.hold = null;
    a.pose = null;
    G.walkieFrom = null;
  }
}

async function callOmer(k) {
  if (!S.almaFound) {
    const n = S.omerChats || 0;
    S.omerChats = n + 1;
    if (n === 0) {
      return overWalkie(k, [
        [k, 'Base to Omer. Base to Omer. Come in, Omer.'],
        ['omer', 'Omer to base. You found the other walkie! But you will never find ME. Over.'],
        [k, 'Do you know where Alma is?'],
        ['omer', 'Somebody is humming upstairs. And it is not me. I do not hum. Over.'],
      ]);
    }
    if (n % 2) return overWalkie(k, [['omer', 'Omer here. Find Alma first. I am saving myself for last. Like dessert. Over.']]);
    return overWalkie(k, [['omer', 'Shhh! Seekers are not supposed to call hiders. That is the rule. ...Over.']]);
  }
  if (S.omerFound) return say(k, 'Omer is right here. No need to shout into a box.');
  const n = S.heardOmer;
  S.heardOmer = n + 1;
  if (n === 0) {
    return overWalkie(k, [
      [k, 'Base to Omer. Base to Omer. Where are you?'],
      ['omer', 'Omer to base. You will never find me. I can see the whole house from up here.'],
      ['omer', 'Also, a bird is looking at me. Over.'],
      [k, { alma: 'A bird. Up high. He is OUTSIDE.', yanai: 'A bird? Birds live outside. ...OMER IS OUTSIDE!' }[k]],
    ]);
  }
  if (n === 1) {
    return overWalkie(k, [
      [k, 'Omer, are you eating?'],
      ['omer', '*crunch* I am NOT eating. *crunch* These are leaves. Over.'],
    ]);
  }
  return overWalkie(k, [['omer', 'Omer here. Still hiding. Still winning. Still so hungry. Over.']]);
}

async function takeWalkie(k) {
  S.walkie = 'taken';
  gain(k, 'walkie');
  return say(k, 'Our walkie-talkie! Omer took the other one. Maybe he left it on.');
}

async function spotSneakers(k) {
  if (!S.almaFound) return say(k, 'Everybody\'s shoes. Alma\'s are here. So she is still in the house.');
  if (!S.knowsOutside) {
    S.knowsOutside = true;
    if (k === 'alma') {
      await say(k, 'Omer\'s sneakers are gone. He went OUTSIDE. That is against the rules.');
      return say(k, 'Well. The rules say nobody HIDES outside. They do not say nobody SEEKS outside.');
    }
    await say(k, 'Omer\'s sneakers are gone! He went OUTSIDE!');
    await say(k, 'The rules say nobody HIDES outside. They do not say nobody SEEKS outside.');
    return say(k, 'Rules are rules.');
  }
  return say(k, 'Omer\'s sneakers are gone. He is outside. The back door is in the laundry room.');
}

async function jumpFor(a, times, height) {
  a.pose = 'up';
  for (let i = 0; i < times; i++) {
    await tween(380, q => {
      a.lift = Math.sin(q * Math.PI) * height;
    });
    a.lift = 0;
    Sound.play('thud');
    a.squash = 0.12;
    await wait(90);
    a.squash = 0;
  }
  a.pose = null;
}

async function takeBackKey(k) {
  const a = active();
  if (k !== 'alma') {
    await jumpFor(a, 2, 34);
    return say(k, 'I jump... I jump... Too high. I am small but my jumps are big. Not big enough.');
  }
  a.pose = 'up';
  await tween(260, q => {
    a.lift = q * 7;
  });
  await wait(250);
  S.backKey = 'taken';
  gain(k, 'backKey');
  await tween(200, q => {
    a.lift = 7 * (1 - q);
  });
  a.lift = 0;
  a.pose = null;
  return say(k, 'Got it. Being tall is a superpower. A small one.');
}

async function unlockBackDoor(k) {
  lose(k, 'backKey');
  Sound.play('clink');
  S.backDoor = true;
  await swing('backDoor', 1);
  return say(k, 'Click. The back door is open.');
}

async function goYard3(k) {
  if (!S.omerFound) actors.omer.behind = { room: 'yard3', x: 840, y: 60, lookUp: true };
  await enterRoom(active(), 'yard3', 92, 374, 1);
  if (S.inYard) return undefined;
  S.inYard = true;
  await say(k, { alma: 'Fresh air. I have read about it.', yanai: 'The YARD! The trampoline! The treehouse!' }[k]);
  return say('omer', '...*crunch*');
}

const goLaundry3FromYard = () => enterRoom(active(), 'laundry3', 840, 370, -1);

async function takeDeskFan(k) {
  S.fan = 'taken';
  gain(k, 'deskFan');
  return say(k, "Dad's fan. It lives in the hall when it is not summer. The cord is SO short.");
}

async function takeCord(k) {
  if (k !== 'alma') return say(k, 'Something orange is up there. A snake? A cord? Too high for me. Alma is tall.');
  S.cord = 'taken';
  gain(k, 'extensionCord');
  return say(k, 'An extension cord. Dad keeps it up here so Negev does not eat it.');
}

async function knockPopcorn(k) {
  if (k !== 'alma') return say(k, 'I poke and poke... Even with a wand I am too short. Alma plus a wand would reach.');
  const a = active();
  a.hold = 'wand';
  a.pose = 'poke';
  await tween(180, q => {
    a.lift = q * 7;
  });
  await say(k, 'Poke... poke... POKE!');
  a.hold = null;
  a.pose = null;
  a.lift = 0;
  S.popcorn = 'bag';
  Sound.play('pop');
  await tween(500, q => {
    G.flying = { id: 'popcornBag', x: lerp(KITCHEN_SHIFT + 75, a.x, q), y: lerp(100, a.y - 150, q) - Math.sin(q * Math.PI) * 30, r: q * 5, s: 0.8 };
  });
  G.flying = null;
  gain(k, 'popcornBag');
  return say(k, 'Got it! Abracadabra, the popcorn falls down. That is not magic. That is physics.');
}

async function reachPopcorn(k) {
  if (k === 'alma') return say(k, 'Too high even for me. I need something long and pokey.');
  return say(k, 'Way too high. Even if I jump. Even if I jump twice.');
}

function endShow() {
  if (!S.momWatching) return;
  S.momWatching = false;
  actors.mom.pose = null;
  actors.yanai.inv.push('windupChick');
  renderInventory();
}

async function magicShow(k) {
  if (k !== 'yanai') return say(k, 'Magic is Yanai\'s thing. I do facts.');
  if (S.momWatching) return say(k, 'The show is ON. I just have to keep going.');
  if (!has(k, 'wand')) return say(k, 'A magician without a wand is just a kid in a hat.');
  if (!S.hatChick) {
    await say('mom', 'A top hat! Very nice, sweetie. Is something going to come out of it?');
    return say(k, '...Not yet. The magic is still loading.');
  }
  const a = active();
  const mom = actors.mom;
  await walkTo(a, mom.x + 150, 368);
  a.face = -1;
  mom.face = 1;
  await say(k, 'Mom! Stand right there! It is SHOWTIME!');
  await say('mom', 'Oh! A show! I have two minutes.');
  await say(k, 'Behold... the Incredible Hopping Chick!');
  await say(k, 'ABRACADABRA!');
  S.hatChick = false;
  renderInventory();
  await sparkle('kitchen3', mom.x + 80, 300);
  Sound.play('crank');
  S.momWatching = true;
  mom.pose = 'clap';
  await say('mom', 'Ha! Bravo! How does it DO that?');
  await say(k, 'A magician never tells. Keep watching. And do NOT look behind you.');
  return say('mom', 'I would not dream of it.');
}

async function popPopcorn(k) {
  const watching = S.momWatching && actors.yanai.room === 'kitchen3' && k !== 'yanai';
  if (!watching) {
    const mom = actors.mom;
    if (S.momWatching && k === 'yanai') return say(k, 'I cannot do the show AND the popcorn. I need an assistant. A tall one.');
    endShow();
    const face = mom.face;
    mom.face = -1;
    S.momNoPopcorn = true;
    await say('mom', 'No popcorn before dinner!');
    await say(k, { alma: 'It is not for eating. It is for science.', yanai: 'It is not for eating. It is BAIT.', omer: 'It is not for me. ...Okay. It is a little bit for me.' }[k]);
    await say('mom', 'Science and bait can wait until after dinner.');
    mom.face = face;
    return undefined;
  }
  lose(k, 'popcornBag');
  Sound.play('whirr');
  await tween(1800, q => {
    if (Math.floor(q * 9) !== Math.floor((G.microwave || 0) * 9) && q > 0.3) Sound.play('pop');
    G.microwave = q;
  });
  G.microwave = null;
  Sound.play('ring');
  S.popcorn = 'popped';
  gain(k, 'popcorn');
  await say('mom', 'Is something... popping?');
  await say('yanai', 'Only the MAGIC, Mom!');
  await say('mom', 'Bravo, bravo. Back to my soup now.');
  endShow();
  return say(k, 'Hot, salty and full of bait.');
}

async function useMicrowave(k) {
  return say(k, 'The microwave. It needs something to cook.');
}

async function placeFan(k) {
  lose(k, 'fanCord');
  S.fan = 'tree';
  Sound.play('click');
  await say(k, 'Plug it in on the deck... unroll, unroll, unroll...');
  await tween(700, q => {
    G.fanTurn = -easeInOut(q);
  });
  G.fanTurn = null;
  return say(k, 'And point it up at the treehouse. Now it needs something to blow.');
}

async function shortCord(k) {
  return say(k, 'The fan cord is too short. The plug is all the way over on the house.');
}

async function popcornTooLow(k) {
  return say(k, 'He cannot smell it from down here. The smell needs a push. Upwards.');
}

async function toggleYardFan(k) {
  S.fanOn = !S.fanOn;
  Sound.play('click');
  if (!S.fanOn) return undefined;
  Sound.play('fan');
  await say('omer', 'Ooh. A breeze. Thank you, servants.');
  return say(k, 'It is blowing up there. But it has to blow something GOOD.');
}

async function lurePopcorn(k) {
  lose(k, 'popcorn');
  S.popcorn = 'fan';
  S.fanOn = true;
  Sound.play('click');
  Sound.play('fan');
  await say(k, 'Popcorn in front of the fan... and the smell goes UP.');
  await wait(1400);
  await say('omer', '*sniff* ...*sniff sniff*');
  await say('omer', 'Is that... POPCORN?!');
  await say('omer', 'Popcorn is my favourite thing in the WHOLE world! More than football!');
  await say(k, { alma: 'More than football. I believe that is the password.', yanai: 'More than football? Then I KNOW the password!' }[k]);
  await say(k, 'POPCORN!');
  await say('omer', '...CORRECT!');
  Sound.play('slide');
  const birdFlies = tween(1100, q => {
    G.birdFly = q;
  });
  await tween(800, q => {
    G.ladderDrop = q;
  });
  G.ladderDrop = null;
  S.ladder = true;
  Sound.play('thud');
  const ladderSways = tween(1200, q => {
    G.ladderSway = 1 - q;
  });
  delete actors.omer.behind;
  await tween(1900, q => {
    G.omerClimb = q;
  });
  G.omerClimb = null;
  await Promise.all([birdFlies, ladderSways]);
  G.birdFly = null;
  G.ladderSway = null;
  S.fanOn = false;
  const omer = actors.omer;
  Object.assign(omer, { room: 'yard3', x: OMER_LADDER_X, y: 372, face: -1, lift: 372 - CLIMB_BOTTOM });
  await tween(420, q => {
    omer.lift = lerp(372 - CLIMB_BOTTOM, 0, q) + Math.sin(q * Math.PI) * 36;
    omer.x = lerp(OMER_LADDER_X, OMER_LADDER_X - 30, q);
  });
  omer.lift = 0;
  Sound.play('thud');
  omer.squash = 0.14;
  await wait(110);
  omer.squash = 0;
  await walkTo(omer, YARD_POPCORN[0] + 60, 372);
  const a = active();
  await walkTo(a, YARD_POPCORN[0] - 80, 374);
  a.face = 1;
  omer.face = -1;
  await say(k, 'FOUND YOU!');
  await say('omer', 'I was not found. I was hungry. That is different.');
  await say(k, { alma: 'It is the same thing, with extra steps.', yanai: 'Found is found. Those are the rules.' }[k]);
  await walkTo(omer, YARD_POPCORN[0] + 30, 372);
  omer.face = -1;
  S.popcorn = 'eating';
  omer.hold = 'popcorn';
  omer.pose = 'eat';
  Sound.play('crash');
  const munching = tween(2200, q => {
    G.munch = q;
  });
  await say('omer', '*CRONCH CRONCH CRONCH*');
  await munching;
  G.munch = null;
  omer.hold = null;
  omer.pose = null;
  S.popcorn = 'eaten';
  await say('mom', 'Who made POPCORN?!');
  await say('omer', '...Magic?');
  await say('omer', 'Fine. I am on your team. Who is left?');
  await say(k, 'Negev.');
  await say('omer', 'Negev? Nobody EVER finds Negev.');
  S.omerFound = true;
  S.team = ['yanai', 'alma', 'omer'];
  renderInventory();
  updateUi();
}

async function talkTreehouse(k) {
  if (S.omerFound) return say(k, 'Nobody up there now. Just crumbs.');
  if (!S.askedPassword) {
    S.askedPassword = true;
    await say(k, 'Omer! We know you are up there!');
    await say('omer', 'Nobody is up here. Password?');
    await say(k, { alma: 'Omer, I am ten and a half. I do not do passwords.', yanai: 'Abracadabra?' }[k]);
    await say('omer', 'Nope. Hint: it is something I love more than football.');
    return say(k, { alma: 'Nothing is more than football for you. Except food.', yanai: 'More than FOOTBALL? That is impossible.' }[k]);
  }
  const n = S.seen.treehouse3 || 0;
  S.seen.treehouse3 = n + 1;
  const lines = [
    [[k, 'Omer, come down!'], ['omer', 'Password!']],
    [[k, 'Is the password FOOTBALL?'], ['omer', 'More than football. And I am SO hungry up here. Over.']],
    [[k, 'Is it... pizza?'], ['omer', 'Close. Salty. Crunchy. It goes POP.']],
  ][n % 3];
  for (const [who, text] of lines) await say(who, text);
  return undefined;
}

const TRAMPOLINE = { x: 1240, y: 304 };
const BOUNCES = {
  alma: { times: 1, height: 44, line: 'One bounce. For science. ...BOING. I saw a bird.' },
  yanai: { times: 3, height: 64, line: 'BOING! BOING! I can see the treehouse window! Somebody is EATING up there!' },
  omer: { times: 4, height: 96, line: 'BOING! BOING! BOING! I could do this all day. Mom says I already do.' },
};

async function bounceTrampoline(k) {
  const a = active();
  const { times, height, line: text } = BOUNCES[k];
  const [x0, y0] = [a.x, a.y];
  await tween(360, q => {
    a.x = lerp(x0, TRAMPOLINE.x, q);
    a.y = lerp(y0, TRAMPOLINE.y, q);
    a.lift = Math.sin(q * Math.PI) * 40;
  });
  const bounce = async () => {
    for (let i = 0; i < times; i++) {
      Sound.play('squeak');
      a.squash = 0.16;
      await wait(90);
      a.squash = 0;
      a.pose = 'up';
      await tween(560, q => {
        a.lift = Math.sin(q * Math.PI) * height;
      });
      a.pose = null;
    }
  };
  await Promise.all([bounce(), say(k, text)]);
  a.lift = 0;
  await tween(360, q => {
    a.x = lerp(TRAMPOLINE.x, x0, q);
    a.y = lerp(TRAMPOLINE.y, y0, q);
    a.lift = Math.sin(q * Math.PI) * 30;
  });
  a.lift = 0;
  Sound.play('thud');
}

function yardBack(c) {
  c.fillStyle = lin(c, 0, 0, 0, 320, '#62b6ff', '#a6dcff', '#e6f6ff');
  c.fillRect(0, 0, 1600, 330);
  glow(c, 1330, 70, 150, 'rgba(255,244,190,.8)');
  oval(c, 1330, 70, 28, 28, '#fff6b8', null);
  for (const [x, y, s] of [[300, 50, 1], [560, 90, 0.7], [1120, 40, 0.9], [1500, 110, 0.6]]) mapCloud(c, x, y, s);
  path(c, 'M0,250 C200,214 380,226 560,244 C760,214 980,222 1180,240 C1360,220 1500,228 1600,236 L1600,320 L0,320Z', '#9fd88a', null);
  for (let x = 190; x < 1600; x += 34) {
    poly(c, [x, 318, x, 206, x + 15, 194, x + 30, 206, x + 30, 318], lin(c, 0, 194, 0, 318, '#f0d6a2', '#d4ae74'), INK, 2);
  }
  for (const y of [226, 290]) poly(c, [190, y, 1600, y, 1600, y + 8, 190, y + 8], '#b8884e', INK, 1.6);
  c.fillStyle = lin(c, 0, 318, 0, 420, '#86d070', '#5aa94c');
  c.fillRect(0, 318, 1600, 102);
  const r = rng(73);
  for (let i = 0; i < 90; i++) {
    const x = 440 + r() * 1160;
    const y = 326 + r() * 90;
    for (const d of [-4, 0, 4]) line(c, [x, y, x + d, y - 8], 'rgba(40,110,40,.5)', 1.6);
  }

  poly(c, [0, 0, 196, 0, 196, 330, 0, 330], '#f4e6c8', INK, 3);
  for (let y = 22; y < 330; y += 22) line(c, [0, y, 196, y], 'rgba(150,110,60,.28)', 2);
  sideDoor(c, 'LAUNDRY', '#3f8f6a');
  at(c, YARD_SOCKET[0], YARD_SOCKET[1], () => {
    poly(c, [-12, -16, 12, -16, 12, 16, -12, 16], '#fff6dc', INK, 2);
    for (const x of [-4, 4]) poly(c, [x - 1.5, -4, x + 1.5, -4, x + 1.5, 4, x - 1.5, 4], INK, null);
    poly(c, [-14, -18, 14, -18, 14, -12, -14, -12], '#cfd6e8', INK, 1.6);
  });
  poly(c, [0, 318, 440, 318, 470, 420, 0, 420], lin(c, 0, 318, 0, 420, '#c98a52', '#9a5f3a'), INK, 2.5);
  for (let y = 334; y < 420; y += 18) line(c, [0, y, 440 + (y - 318) * 0.29, y], 'rgba(70,35,15,.4)', 2);

  for (const x of [300, 620]) limb(c, [x, 330, x, 86], 6, '#cfd6e8');
  path(c, 'M300,92 Q460,120 620,92', null, INK, 2);

  path(c, 'M786,334 C796,280 800,220 806,150 L868,150 C872,220 878,282 892,334 C870,326 810,326 786,334Z', lin(c, 786, 0, 892, 0, '#8a5a3a', '#b07a4a', '#7a4a2a'), INK, 3);
  for (const [x0, y0, x1, y1] of [[812, 280, 818, 210], [856, 300, 850, 230]]) line(c, [x0, y0, x1, y1], 'rgba(60,30,10,.45)', 2.5);
  limb(c, [860, 200, 1000, 150], 12, '#8a5a3a');
  limb(c, [810, 210, 690, 160], 11, '#8a5a3a');
  const crown = [[700, 60, 90], [820, 20, 110], [960, 40, 100], [1060, 90, 70], [640, 120, 60], [1080, 150, 50]];
  for (const [x, y, rr] of crown) oval(c, x, y, rr, rr * 0.78, INK, INK, 6);
  for (const [x, y, rr] of crown) oval(c, x, y, rr, rr * 0.78, '#4fae58', null);
  for (const [x, y, rr] of crown) oval(c, x - rr * 0.2, y - rr * 0.25, rr * 0.55, rr * 0.4, '#6fcf6a', null);

  poly(c, [726, 172, 986, 172, 986, 66, 726, 66], lin(c, 0, 66, 0, 172, '#d49a5c', '#b07a44'), INK, 3);
  for (let y = 84; y < 172; y += 18) line(c, [728, y, 984, y], 'rgba(90,50,20,.35)', 2);
  poly(c, [706, 72, 856, 8, 1006, 72], '#e2503f', INK, 3);
  poly(c, [730, 66, 856, 18, 982, 66], 'rgba(255,255,255,.18)', null);
  const [wx, wy, ww, wh] = OMER_WINDOW;
  poly(c, [wx - 6, wy - 6, wx + ww + 6, wy - 6, wx + ww + 6, wy + wh + 6, wx - 6, wy + wh + 6], '#8a5a3a', INK, 2.5);
  poly(c, [wx, wy, wx + ww, wy, wx + ww, wy + wh, wx, wy + wh], '#3a2a40', INK, 2);
  at(c, 940, 110, () => {
    poly(c, [-32, -16, 32, -18, 33, 16, -31, 17], '#fff6dc', INK, 2);
    c.font = `bold 11px ${FONT}`;
    c.textAlign = 'center';
    c.fillStyle = '#e2503f';
    c.fillText('NO', 0, -2);
    c.fillText('SEEKERS!', 0, 11);
  }, 1, 1, 0.06);
  poly(c, [700, 172, 1012, 172, 1012, 188, 700, 188], '#a86a3a', INK, 2.5);
  for (let x = 708; x < 1012; x += 26) limb(c, [x, 172, x, 150], 3.5, '#8a5a3a');
  limb(c, [704, 150, 1008, 150], 4, '#8a5a3a');
  for (const [x, y, rr] of [[1010, 168, 40], [690, 190, 34]]) {
    oval(c, x, y, rr, rr * 0.7, INK, INK, 6);
    oval(c, x, y, rr, rr * 0.7, '#4fae58', null);
  }

  at(c, 1240, 0, () => {
    for (const x of [-100, -40, 40, 100]) limb(c, [x, 302, x * 1.08, 348], 6, '#2a2440');
    oval(c, 0, 296, 132, 26, '#3f6fd0', INK, 3);
    oval(c, 0, 296, 112, 19, '#2a2440', INK, 2);
    oval(c, -30, 292, 40, 6, 'rgba(255,255,255,.12)', null);
  });

  curls(c, [[1410, 250, 40], [1470, 228, 44], [1540, 240, 46], [1600, 230, 44], [1440, 300, 36], [1520, 296, 40], [1590, 300, 40]], '#3f8f4a', '#5fb35a');
  at(c, 1450, 338, () => {
    oval(c, 0, 2, 22, 6, 'rgba(30,5,30,.3)', null);
    path(c, 'M-16,0 C-18,-20 18,-20 16,0Z', '#3f6fd0', INK, 2);
    oval(c, 0, -26, 11, 10, '#f2c49a', INK, 2);
    path(c, 'M-10,-28 C-12,-44 12,-44 10,-28 C4,-24 -4,-24 -10,-28Z', '#fff6dc', INK, 1.8);
    poly(c, [-12, -30, 0, -66, 12, -30], '#e2503f', INK, 2);
    oval(c, 0, -27, 2.4, 2, '#e26a5a', null);
  });
}

function drawYardSheets(c, t) {
  const blowing = S.fanOn;
  [[330, 80, '#ff9ccf'], [424, 90, '#ffffff'], [526, 74, '#8ed8ff']].forEach(([x0, w, col], i) => {
    const top = 92 + Math.sin(((x0 + w / 2 - 300) / 320) * Math.PI) * 26;
    const flap = Math.sin(t * (blowing ? 9 : 1.8) + i * 1.7) * (blowing ? 12 : 3);
    const lean = blowing ? -16 : 0;
    const lift = blowing ? 16 : 0;
    path(c, `M${x0},${top} L${x0 + w},${top} L${x0 + w + 4 + lean + flap},${top + 120 - lift} C${x0 + w * 0.6 + lean},${top + 128 - lift + flap} ${x0 + w * 0.3 + lean},${top + 114 - lift - flap} ${x0 - 3 + lean + flap * 0.6},${top + 122 - lift}Z`, col, INK, 2.2);
    for (const px of [x0 + 8, x0 + w - 8]) poly(c, [px - 3, top - 6, px + 3, top - 6, px + 3, top + 8, px - 3, top + 8], '#c98a52', INK, 1.2);
  });
}

function drawYardBird(c, t) {
  if (S.ladder && G.birdFly == null) return;
  const q = G.birdFly || 0;
  const hop = q ? 0 : Math.abs(Math.sin(t * 3)) * 4;
  const flap = q ? Math.sin(t * 40) * 0.9 : 0;
  at(c, 1000 + q * 520, 142 - hop - q * 240 - Math.sin(q * Math.PI) * 30, () => {
    oval(c, 0, 0, 10, 8, '#49b4e8', INK, 1.8);
    oval(c, -7, -6, 6, 6, '#49b4e8', INK, 1.8);
    oval(c, -9, -7, 1.4, 1.4, INK, null);
    poly(c, [-13, -6, -19, -4, -13, -3], '#ffb13d', INK, 1);
    at(c, 4, -2, () => poly(c, [0, 0, 14, -4, 12, 4], '#2b8ac0', INK, 1.4), 1, 1, -flap);
  }, q ? -1 : 1, 1);
}

function drawTreehouseOmer(c, t) {
  if (S.ladder || G.omerClimb != null) return;
  const [wx, wy, ww, wh] = OMER_WINDOW;
  c.save();
  c.beginPath();
  c.rect(wx, wy, ww, wh);
  c.clip();
  const bob = Math.sin(t * 2) * 2;
  at(c, wx + ww / 2, wy + 124 + bob, () => drawKid(c, 'omer', stateOf(actors.omer, t)), -0.62, 0.62);
  c.restore();
  if (S.popcorn !== 'fan') {
    const q = (t * 0.7) % 1;
    oval(c, wx + 20 + q * 6, wy + wh + q * 160, 2.2, 2.2, '#d4ae74', null);
  }
}

function drawYardLadder(c, t) {
  const drop = G.ladderDrop;
  const length = S.ladder ? 180 : drop != null ? bounceOut(drop) * 180 : 0;
  if (length > 0) {
    const sway = G.ladderSway || 0;
    const off = y => Math.sin(t * 7) * sway * ((y - 184) / 180) * 18;
    const end = 184 + length;
    for (const x of [OMER_LADDER_X - 14, OMER_LADDER_X + 14]) path(c, `M${x},184 Q${x + off(end) * 0.4},${184 + length / 2} ${x + off(end)},${end}`, null, '#c49a5c', 3.4);
    for (let y = 204; y < end; y += 22) line(c, [OMER_LADDER_X - 14 + off(y), y, OMER_LADDER_X + 14 + off(y), y], '#a86a3a', 4);
  }
  if (!S.ladder && drop == null) {
    oval(c, OMER_LADDER_X, 166, 24, 10, '#c49a5c', INK, 2.2);
    oval(c, OMER_LADDER_X, 164, 14, 5, '#a86a3a', null);
  }
  if (!S.omerFound) {
    const sway = S.fanOn ? Math.sin(t * 4.2) * 0.5 : Math.sin(t * 1.6) * 0.3;
    at(c, 760, 186, () => {
      line(c, [0, 0, 0, 34], '#fff6dc', 2);
      at(c, 0, 40, () => drawShoe(c, 0, 0, BUILD.omer.shoe, 0), 1, 1, 0.3 + Math.sin(t * 2.3) * 0.25);
    }, 1, 1, sway);
  }
}

function drawYardFan(c, t) {
  if (S.fan !== 'tree') return;
  path(c, `M${YARD_SOCKET[0]},${YARD_SOCKET[1] + 12} C${YARD_SOCKET[0] + 10},300 200,350 400,360 S700,340 ${YARD_FAN[0] - 12},${YARD_FAN[1] - 2}`, null, INK, 5);
  path(c, `M${YARD_SOCKET[0]},${YARD_SOCKET[1] + 12} C${YARD_SOCKET[0] + 10},300 200,350 400,360 S700,340 ${YARD_FAN[0] - 12},${YARD_FAN[1] - 2}`, null, '#ff9b3d', 3);
  at(c, YARD_FAN[0], YARD_FAN[1], () => drawDeskFan(c, S.fanOn ? t * 30 : 0.4, G.fanTurn ?? -1), 1.1);
  if (S.popcorn === 'fan') at(c, YARD_POPCORN[0], YARD_POPCORN[1], () => drawPopcornBag(c, true), 0.9);
}

function drawYardSmell(c, t) {
  if (!S.fanOn) return;
  const strong = S.popcorn === 'fan';
  for (let i = 0; i < (strong ? 5 : 3); i++) {
    const q = (t * 0.6 + i / 5) % 1;
    const x0 = YARD_FAN[0] + 30 + q * 20;
    const y0 = YARD_FAN[1] - 60 - q * 190;
    c.globalAlpha = (1 - q) * (strong ? 0.9 : 0.5);
    path(c, `M${x0},${y0} q8,-10 0,-20 q-8,-10 0,-20`, null, strong ? '#fff0b0' : '#ffffff', 3);
    c.globalAlpha = 1;
  }
}

const CLIMB_STEPS = 7;
const CLIMB_BOTTOM = 344;

function drawOmerClimb(c, t) {
  if (G.omerClimb == null) return;
  const p = G.omerClimb * CLIMB_STEPS;
  const step = Math.min(CLIMB_STEPS, Math.floor(p) + easeInOut(Math.min(1, (p % 1) * 1.5)));
  const k = depth(372);
  const state = { ...stateOf(actors.omer, t), pose: 'climb', t: (p * Math.PI) / 9 };
  at(c, OMER_LADDER_X + Math.sin(p * Math.PI) * 3, lerp(196, CLIMB_BOTTOM, step / CLIMB_STEPS), () => drawKid(c, 'omer', state), -k, k, Math.sin(p * Math.PI) * 0.04);
}

function drawMunch(c, t) {
  if (G.munch == null) return;
  const omer = actors.omer;
  const k = depth(omer.y);
  for (let i = 0; i < 12; i++) {
    const phase = (G.munch * 4 + i / 12) % 1;
    const side = i % 2 ? 1 : -1;
    const x = omer.x + omer.face * 26 * k + side * phase * (16 + (i % 4) * 10);
    const y = omer.y - 178 * k - phase * 50 + phase * phase * 110;
    curls(c, [[x, y, 3.6]], '#fffbe6', '#ffe08a');
  }
}

function drawWalkieStatic(c, t) {
  if (!G.walkieFrom || !G.speech || G.speech.id !== 'omer') return;
  const a = actors[G.walkieFrom];
  if (a.room !== (G.viewRoom || active().room)) return;
  const k = depth(a.y);
  const x = a.x + a.face * 30 * k;
  const y = a.y - 200 * k;
  for (let i = 0; i < 3; i++) {
    const wob = Math.sin(t * 30 + i * 2) * 3;
    path(c, `M${x + a.face * (10 + i * 9)},${y - 10 + wob} l${a.face * 5},6 l${a.face * -4},5 l${a.face * 5},6`, null, i % 2 ? '#7fe0ff' : '#fff6b8', 2.4);
  }
}

const staticProp = { y: 997, draw: drawWalkieStatic };

function drawMicrowave(c) {
  poly(c, [150, 236, 242, 236, 242, 244, 150, 244], '#c98a52', INK, 2);
  for (const x of [156, 236]) limb(c, [x, 244, x, 326], 5, '#8a5a3a');
  poly(c, [154, 296, 238, 296, 238, 302, 154, 302], '#c98a52', INK, 1.6);
  poly(c, [154, 188, 238, 188, 238, 236, 154, 236], lin(c, 0, 188, 0, 236, '#f4f8fc', '#d6dfe8'), INK, 2.4);
  const q = G.microwave;
  poly(c, [160, 194, 212, 194, 212, 230, 160, 230], q != null ? '#ffe08a' : '#2a2440', INK, 2);
  if (q != null) {
    glow(c, 186, 212, 40, 'rgba(255,230,140,.6)');
    const stage = Math.floor(clamp((q - 0.25) / 0.6, 0, 1) * 4) / 4;
    const jump = Math.abs(Math.sin(q * Math.PI * 18)) * (q > 0.25 ? 0.06 : 0);
    at(c, 186, 222, () => drawPopcornBag(c, stage >= 0.75), 0.5 + stage * 0.2 + jump, 0.4 + stage * 0.4 + jump, Math.sin(q * 20) * 0.1);
  }
  for (const y of [198, 208, 218]) poly(c, [218, y, 232, y, 232, y + 6, 218, y + 6], '#cfd6e8', INK, 1);
  poly(c, [216, 224, 234, 224, 234, 230, 216, 230], q != null ? '#7cf07a' : '#2a6f4a', INK, 1);
  if (q != null && q > 0.3) {
    const n = Math.floor(q * 9);
    const amount = (q * 9) % 1;
    const spots = [[176, 168], [214, 160], [196, 150], [168, 156], [222, 172]];
    const [px, py] = spots[n % spots.length];
    drawShout(c, px, py - amount * 10, { text: 'POP!', amount: 1 - amount }, G.t);
  }
}

function drawShowChick(c, t) {
  if (!S.momWatching || actors.yanai.room !== 'kitchen3') return;
  at(c, actors.mom.x + 75 + Math.sin(t * 1.2) * 20, 372, () => drawWindupChick(c, t), 1.1);
}

function drawToyboxWalkie(c) {
  if (S.toybox && S.walkie === 'toybox') at(c, 1062, 266, () => drawItem(c, 'walkie'), 0.75, 0.75, 0.3);
}

function drawHallFan(c) {
  if (S.fan === 'hall') at(c, 960, 334, () => drawDeskFan(c, 0.4), 1.1);
}

function drawWardrobeCord(c) {
  if (S.cord !== 'wardrobe') return;
  at(c, 860, 36, () => drawCordCoil(c));
  path(c, 'M868,42 C874,52 884,58 880,74', null, INK, 5);
  path(c, 'M868,42 C874,52 884,58 880,74', null, '#ff9b3d', 3);
}

function drawLaundryKey(c) {
  if (S.backKey === 'hook') at(c, 748, 124, () => drawItem(c, 'keys'), 0.7, 0.7, 0.1);
}

function drawBackDoorOpen(c) {
  const q = S.doors.backDoor || 0;
  if (q <= 0) return;
  poly(c, [798, 324, 801, 74, 912, 72, 916, 324], lin(c, 0, 74, 0, 324, '#a6dcff', '#e6f6ff', '#86d070'), INK, 3);
  poly(c, [798, 324, 801, 74, 820, 82, 818, 316], '#3f8f6a', INK, 2.5);
  at(c, 801, 0, () => poly(c, [-3, 324, 0, 74, 111, 72, 115, 324], lin(c, 0, 74, 0, 324, '#7fcf9a', '#3f8f6a'), INK, 3), 1 - q * 0.82, 1);
}

const yardSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'yard3', name, rect, walk, def, on, extra);

SPOTS.push(
  kids3Spot('walkie3', 'walkie-talkie', [1036, 250, 52, 34], [1066, 376], 'pickup', {
    look: { all: 'Our walkie-talkie!' },
    pickup: takeWalkie,
  }, { when: () => S.toybox && S.walkie === 'toybox' }),
  hall3Spot('deskFan3', "Dad's fan", [930, 270, 60, 66], [960, 372], 'pickup', {
    look: { all: "Dad's desk fan. It only comes out in summer. The cord is tiny." },
    pickup: takeDeskFan,
    use: { all: 'Click. Nothing. It is not plugged in. The cord does not reach the wall.' },
  }, { when: () => S.fan === 'hall' }),
  bedroomSpot('cord3', 'extension cord', [838, 22, 54, 54], [836, 368], 'pickup', {
    look: { all: 'Something orange on top of the wardrobe. An extension cord!' },
    pickup: takeCord,
  }, { when: () => S.cord === 'wardrobe' }),
  laundrySpot('toYard3', 'backyard', [784, 60, 146, 266], [840, 370, 1], 'walk', {
    walk: goYard3, open: goYard3, use: goYard3,
    look: { all: 'The backyard. Somewhere out there: Omer.' },
  }, { when: () => S.backDoor }),
  kitchen3Spot('microwave3', 'microwave', [150 - KITCHEN_SHIFT, 186, 90, 52], [196 - KITCHEN_SHIFT + 40, 370, -1], 'open', {
    look: { all: 'The microwave. It makes popcorn in three minutes. Mom says not before dinner.' },
    open: useMicrowave, use: useMicrowave,
    useWith: { popcornBag: popPopcorn, popcorn: { all: 'It is already popped. Any more and it turns into charcoal.' } },
  }),
  kitchen3Spot('popcornBox3', 'popcorn', [56, 86, 40, 30], [90, 366, -1], 'pickup', {
    look: { all: 'POPCORN! On the very top shelf. Of course.' },
    pickup: reachPopcorn, pull: reachPopcorn,
    useWith: { wand: knockPopcorn },
  }, { when: () => S.doors.pantry > 0.5 && S.popcorn === 'shelf' }),

  yardSpot('toLaundry3y', 'laundry room', [14, 66, 124, 258], [80, 368, -1], 'open', {
    walk: goLaundry3FromYard, open: goLaundry3FromYard, use: goLaundry3FromYard,
    look: { all: 'Back inside to the laundry room.' },
  }),
  yardSpot('socket3', 'outdoor plug', [150, 226, 36, 40], [200, 374, -1], 'look', {
    look: { all: 'An outdoor plug. With a little lid so the rain does not get in.' },
    useWith: { deskFan: shortCord, fanCord: placeFan, extensionCord: { all: 'Plug in the cord... and then what? It needs something on the other end.' } },
  }),
  yardSpot('sheets3', 'washing line', [300, 86, 320, 160], [460, 372], 'look', {
    look: { all: 'Mom\'s sheets, drying. Nobody behind them. I checked. Twice.' },
    pull: { all: 'If I pull a sheet down, I have to fold it. That is the rule.' },
    open: { all: 'Sheet. Sheet. Sheet. No Omer.' },
  }),
  yardSpot('treehouse3', 'treehouse', [706, 8, 300, 166], [900, 374, 1], 'talk', {
    look: k => say(k, S.omerFound ? 'The treehouse. Empty now. Except for crumbs.' : 'The treehouse. The ladder is pulled up. Somebody is up there. Somebody crunchy.'),
    talk: talkTreehouse,
    open: { all: 'I cannot open it from down here. The ladder is up there with him.' },
    useWith: { popcorn: popcornTooLow, popcornBag: { all: 'Raw popcorn does not smell of anything. It has to pop first.' }, walkie: k => callOmer(k) },
  }),
  yardSpot('omerWindow3', 'Omer', OMER_WINDOW, [900, 374, 1], 'talk', {
    look: { all: 'OMER! In the treehouse window! Eating something. Of course.' },
    talk: talkTreehouse,
    useWith: { popcorn: popcornTooLow },
  }, { when: () => !S.omerFound }),
  yardSpot('sneaker3', "Omer's sneaker", [736, 186, 50, 64], [760, 374], 'look', {
    look: { all: 'Omer\'s sneaker, hanging by its laces. He is up there. I KNEW it.' },
    pickup: { all: 'Too high. He hung it up there on purpose. To show off.' },
  }, { when: () => !S.omerFound }),
  yardSpot('tree3', 'tree', [786, 190, 106, 144], [760, 374, 1], 'look', {
    look: { all: 'The big tree. The treehouse is up top.' },
    open: { alma: 'I can reach the first branch. Then what? I am a reader, not a monkey.', yanai: 'The first branch is way up there. My legs are short. My dreams are tall.', omer: 'I climbed it with no ladder once. Mom made me promise never again.' },
    use: { alma: 'I can reach the first branch. Then what? I am a reader, not a monkey.', yanai: 'The first branch is way up there. My legs are short. My dreams are tall.', omer: 'I climbed it with no ladder once. Mom made me promise never again.' },
    useWith: { deskFan: shortCord, fanCord: placeFan, popcorn: popcornTooLow },
  }),
  yardSpot('yardFan3', "Dad's fan", [YARD_FAN[0] - 30, YARD_FAN[1] - 80, 60, 84], [YARD_FAN[0] - 50, 374, 1], 'use', {
    look: k => say(k, S.fanOn ? 'Blowing up at the treehouse.' : 'Dad\'s fan, pointing up at the treehouse.'),
    use: toggleYardFan, push: toggleYardFan,
    useWith: { popcorn: lurePopcorn, popcornBag: { all: 'Raw popcorn does not smell of anything. It has to pop first.' } },
  }, { when: () => S.fan === 'tree' && !S.omerFound }),
  yardSpot('trampoline3', 'trampoline', [1110, 270, 260, 60], [1240, 376], 'use', {
    look: { all: 'The trampoline. Omer says he can bounce higher than the treehouse.' },
    use: k => bounceTrampoline(k),
    push: k => bounceTrampoline(k),
  }),
  yardSpot('hedge3', 'hedge', [1390, 190, 210, 140], [1440, 376], 'look', {
    look: { all: 'The hedge. Too thick to hide in. Unless you are very, very small.' },
  }),
  yardSpot('gnome3', 'garden gnome', [1430, 270, 42, 72], [1420, 378, 1], 'look', {
    look: { all: 'Mr. Gnome. He sees everything. He tells nobody.' },
    talk: { all: 'Mr. Gnome, have you seen Omer? ...He is not talking. Classic gnome.' },
  }),
);

Object.assign(ROOMS, {
  yard3: {
    width: 1600,
    minX: 60,
    maxX: 1540,
    back: yardBack,
    props: [
      { y: 1, draw: drawTreehouseOmer },
      { y: 1.5, draw: drawYardSheets },
      { y: 2, draw: drawYardLadder },
      { y: 2.5, draw: drawYardBird },
      { y: 340, draw: drawYardFan },
      { y: 380, draw: drawOmerClimb },
      { y: 996, draw: drawMunch },
      { y: 998, draw: drawYardSmell },
      sparkleProp,
      staticProp,
    ],
    light() {},
  },
});
ROOMS.kids3.props.push({ y: 341, draw: drawToyboxWalkie });
ROOMS.hall3.props.push({ y: 334, draw: drawHallFan });
ROOMS.bedroom3.props.push({ y: 3, draw: drawWardrobeCord });
ROOMS.laundry3.props.push({ y: 3, draw: drawLaundryKey }, { y: 4, draw: drawBackDoorOpen });
ROOMS.kitchen3.props.push({ y: 5, draw: drawMicrowave }, { y: 373, draw: drawShowChick }, sparkleProp);
ROOM_LABELS.yard3 = 'backyard';
for (const room of ['kids3', 'landing3', 'bedroom3', 'bath3', 'hall3', 'kitchen3', 'laundry3']) ROOMS[room].props.push(staticProp);

function hintText3Omer() {
  if (S.omerFound) return ['Omer is found! Negev is next.', 'Part two is done. Negev is still hiding.'];
  const anyHas = item => S.team.some(k => has(k, item));
  if (!S.backDoor) {
    if (S.walkie === 'toybox' && !S.heardOmer) return ['Omer took a walkie-talkie. There is another one.', "OPEN the toy box in the kids' room."];
    if (!S.heardOmer) return ['Call him!', 'USE the walkie-talkie.'];
    if (S.backKey === 'hook') return ['He is outside! The back door is locked.', 'Switch to Alma. PICK UP the key in the laundry room.'];
    return ['The key fits the back door.', 'USE the back door key with the back door.'];
  }
  if (!S.askedPassword) return ['He is in the treehouse.', 'TALK TO the treehouse in the backyard.'];
  if (S.popcorn === 'shelf') {
    if (S.doors.pantry < 1) return ['Something Omer loves more than football...', 'OPEN the pantry in the kitchen.'];
    if (!has('alma', 'wand')) return ['The popcorn is too high. Even for Alma.', 'GIVE the magic wand to Alma.'];
    return ['Alma plus a wand is very long.', 'Switch to Alma. USE the magic wand with the popcorn.'];
  }
  if (S.popcorn === 'bag') {
    if (!S.momNoPopcorn) return ['Popcorn needs popping.', 'USE the popcorn with the microwave.'];
    if (S.momWatching) return ['Mom is watching the show. Quick!', 'Switch to Alma. USE the popcorn with the microwave.'];
    if (!has('yanai', 'wand')) return ['Mom needs a distraction. A magic one.', 'GIVE the magic wand back to Yanai.'];
    if (!S.hatChick) return ['Something has to come out of the hat.', "USE Negev's wind-up chick with the magic hat."];
    return ['Mom loves a show.', 'Switch to Yanai. USE the magic hat with Mom.'];
  }
  if (S.fan !== 'tree') {
    if (S.fan === 'hall') return ['The smell has to go UP. With wind.', "PICK UP Dad's fan in the hall."];
    if (anyHas('fanCord')) return ['Point it at the treehouse.', 'USE the fan with the tree in the backyard.'];
    if (S.cord === 'wardrobe') return ['The fan cord is too short.', "Switch to Alma. PICK UP the extension cord on the wardrobe in Mom and Dad's room."];
    if (!S.team.some(k => has(k, 'deskFan') && has(k, 'extensionCord'))) return ['One kid needs the fan AND the cord.', 'GIVE the extension cord to whoever has the fan.'];
    return ['Fan plus cord.', 'USE the extension cord with the fan.'];
  }
  return ['Popcorn plus wind.', 'USE the hot popcorn with the fan.'];
}
