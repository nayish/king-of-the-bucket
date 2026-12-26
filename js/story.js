const ITEM_INFO = {
  spinner: {
    name: 'fidget spinner',
    useAtOnce: true,
    on: {
      look: {
        alma: 'A fidget spinner. Scientists say it helps you focus. I read that while spinning it.',
        omer: 'The fastest spinner in the class. It has never lost a race.',
        yanai: 'It is a tiny helicopter that does not fly. My favourite kind.',
      },
      use: k => spinSpinner(k),
      open: { all: 'There is nothing inside. Just pure spinning.' },
      talk: { all: 'It said "wheeeee". I think.' },
    },
  },
  phone: {
    name: "Alma's phone",
    on: {
      look: { all: "Three percent battery. I live on the edge.|I have Mom's ringtone on here. It can wake the dead. Or Dad." },
      open: { all: 'It has no lid. It is not a jar, people.' },
      talk: { all: 'Hello? ...Nobody. Just my own beautiful reflection.' },
    },
  },
  ball: {
    name: 'football',
    on: {
      look: {
        alma: 'A football. It has broken two windows and one friendship.',
        omer: 'My precious. I know its every bounce.',
        yanai: 'It smells like feet. I love it.',
      },
    },
  },
  snack: {
    name: 'Bamba',
    on: {
      look: { all: 'Peanut-flavoured treasure. Accepted as money in most kindergartens.' },
      open: {
        alma: 'If I open it, Omer will hear. He can hear a snack bag from space.',
        omer: 'Must... not... eat... the mission.',
        yanai: 'Just one? ...No. Be strong, Yanai. Be strong.',
      },
      use: { all: 'This is for the king. Sadly.' },
    },
  },
  shampoo: {
    name: 'slippery shampoo',
    on: {
      look: {
        alma: "'Slippo Shampoo. No more tears.' Then in tiny letters: 'We cannot promise no screaming.'",
        omer: 'Slippery stuff. One drop on the stairs and you are a legend.',
        yanai: 'It has a smiley face. So it is either very nice or very evil.',
      },
      open: { all: 'It is already open. And already on my sleeve.' },
    },
  },
  tooth: {
    name: "Yanai's tooth",
    on: {
      look: { all: 'My front tooth! I am waiting for the tooth fairy to make a better offer.' },
      use: { all: 'I tried putting it back. It has moved on.' },
    },
  },
  sandwich: {
    name: 'very old sandwich',
    on: {
      look: { all: 'I found it in my school bag. I think it is from second grade.|It just blinked.' },
      use: { all: 'You do not use this sandwich. This sandwich uses YOU.' },
      open: { all: 'There is a tiny village in here. They have a mayor.' },
    },
  },
};

const DEFAULTS = {
  give: {
    alma: ["I don't think they want that.", 'A lovely gift. For somebody else.'],
    omer: ['Nah. I just met them.', 'Not a present situation.'],
    yanai: ['But then I will not have it!', 'No thank you, says everybody.'],
  },
  useWith: {
    alma: ['In what universe would that work?', 'Those two are not speaking to each other.'],
    omer: ['I tried it in my head. There was an explosion.', 'Bold idea. No.'],
    yanai: ['I bonked them together. Nothing.', 'That does not go there. Believe me, I have tried.'],
  },
  open: {
    alma: ['It does not open. I have checked with science.'],
    omer: ['I pulled a muscle just thinking about it.'],
    yanai: ['Open sesame! ...Open tahini?'],
  },
  close: {
    alma: ['It is as closed as it will ever be.'],
    omer: ['Closing things is how Mom says hello.'],
    yanai: ['I never close anything. Ask the fridge.'],
  },
  pickup: {
    alma: ['That will never fit in my bag. I checked.', 'I can not take that with me. It belongs here.'],
    omer: ['Too heavy. And I had a big lunch.', 'If I touch it, it becomes my job to tidy it.'],
    yanai: ['I am small but I am not a truck.', 'Hnnnngh! ...It lives here now.'],
  },
  push: {
    alma: ['I would rather not.'],
    omer: ['I pushed. It pushed back.'],
    yanai: ['PUSH! ...I think I moved the planet instead.'],
  },
  pull: {
    alma: ['Pulling it would only encourage it.'],
    omer: ['It will not budge. Respect.'],
    yanai: ['I pulled! My arms are longer now.'],
  },
  talk: {
    alma: ['It is a very good listener. Unlike my brothers.'],
    omer: ['It said nothing. Rude.'],
    yanai: ['Hello! ...It is shy.'],
  },
  use: {
    alma: ['I have no idea how to use that, and I read manuals for fun.'],
    omer: ['I used it. Did you see? Very fast.'],
    yanai: ['I do not know how. I am six. And a HALF.'],
  },
};

const NOT_YOURS = {
  phone: 'Give away my phone? Ha. Haha. Ha. No.',
  tooth: 'No! Grow your own!',
  sandwich: 'Nobody wants it. I have asked.',
};

const SPINS = {
  alma: ['Spinning helps me think. Right now I am thinking: wheee.', 'Twelve seconds. A new personal record.'],
  omer: ['Watch this. One finger. No look.', 'I could do this all day. Mom says I already do.'],
  yanai: ['Round and round and round and round and round and round...', 'I made it go so fast it is invisible! ...Oh, there it is.'],
};

async function takeSpinner(k) {
  S.spinner = 'taken';
  gain(k, 'spinner');
  await say(k, { alma: 'Mine now. For science.', omer: 'Yes! I thought I lost this in the sofa.', yanai: 'A spinner! In my pocket it goes!' }[k]);
}

async function spinSpinner(k) {
  const a = actors[k];
  Sound.play('whirr');
  a.spin = 0;
  a.spinBlur = 1;
  await Promise.all([
    tween(2600, q => {
      a.spin = 46 * (1 - (1 - q) ** 2.4);
      a.spinBlur = Math.max(0, 1 - q * 1.25);
    }),
    run(SPINS[k], k),
  ]);
  a.spin = null;
  a.spinBlur = 0;
  Sound.play('click');
}

async function handOver(to, k, item) {
  if (S.chapter === 2 && to === 'omer' && item === 'shoes') return wearShoes(k);
  if (item === 'tooth' && to !== 'yanai') return say(to, { alma: 'Ew. It has been IN your MOUTH. Keep it.', omer: 'Keep your mouth bones to yourself.' }[to]);
  if (NOT_YOURS[item]) {
    await say(k, NOT_YOURS[item]);
    if (item === 'sandwich') await say(to, 'It is growling at me!');
    return;
  }
  actors[to].face = -active().face;
  await say(k, `Here, ${NAMES[to]}. Guard it with your life.`);
  lose(k, item);
  actors[to].inv.push(item);
  Sound.play('pick');
  await say(to, { alma: 'Finally, a responsible adult has it.', omer: 'Nice. Mine now.', yanai: 'YESSS! What is it?' }[to]);
}

const CHATS = {
  'alma>omer': [['Omer, have you tried being helpful?', 'Once. It was not for me.'], ['Any ideas?', 'I am the one who kicks things. That is my whole plan. Always.']],
  'alma>yanai': [['Yanai, what are you doing?', 'Thinking about dinosaurs.|Their baths must have been HUGE.'], ['Can you squeeze under furniture?', 'I LIVE under furniture.']],
  'omer>alma': [['Alma, you are the oldest. Fix this.', 'I am ten and a half. I am basically a manager.|Managers do not fix. They point.'], ['Can your phone do anything useful?', 'It can sound exactly like Mom calling. Want to see Dad fly?']],
  'omer>yanai': [['Yanai, show me the gap!', 'Look! I can fit a whole noodle thwough it!'], ['Race you to the door.', 'I already won. In my head.']],
  'yanai>alma': [['Alma, can I have your phone?', 'No.'], ['Alma, can I have your phone NOW?', 'Time has passed. The answer has not.']],
  'yanai>omer': [['Omer, can you kick a ball to the moon?', 'Easy. The hard part is getting it back.'], ['Omer, what is inside the sandwich?', 'We do not speak of it. It listens.']],
};

function kidSpotOn(id) {
  return {
    look: {
      alma: { omer: 'Omer. Eight and a half. Powered by football and crumbs.', yanai: 'Yanai. Six and a half. One tooth short of a full smile.' }[id] || '',
      omer: { alma: 'Alma. Ten and a half. The half is very important to her.', yanai: 'Yanai. He can fit anywhere. We once found him in a drawer.' }[id] || '',
      yanai: { alma: 'Alma. She knows everything. She told me so.', omer: 'Omer. He is the fastest person in the corridor.' }[id] || '',
    },
    talk: async k => {
      const list = (S.chapter === 3 && CHATS3[`${k}>${id}`]) || CHATS[`${k}>${id}`];
      const n = S.seen[`${k}${id}`] || 0;
      S.seen[`${k}${id}`] = n + 1;
      actors[id].face = -active().face;
      const [q, r] = list[n % list.length];
      await say(k, q);
      await say(id, r);
    },
    push: async k => {
      await say(id, 'MOOOOM! They are pushing me!');
      if (S.chapter === 3) return say('mom', 'No pushing in hide and seek!');
      await say(k, 'Mom is not home. That is the whole problem.');
    },
    pull: { all: 'We are saving the pulling for later.' },
    pickup: { alma: 'I used to carry them. Then they discovered mud.', omer: 'I could lift them. I just do not want to show off.', yanai: 'One day I will be bigger. Then we will see who lifts who.' },
    give: { any: (k, item) => handOver(id, k, item) },
    useWith: { any: (k, item) => handOver(id, k, item) },
  };
}
const KID_SPOTS = Object.fromEntries(KIDS.map(k => [k, kidSpotOn(k)]));

async function kickBall(k) {
  if (k === 'alma') return say(k, 'The last time I kicked a ball, we had to buy a new window.|Omer is the one with the magic foot.');
  if (k === 'yanai') {
    active().pose = 'kick';
    await wait(350);
    active().pose = null;
    return say(k, 'I kicked! ...The ball did not notice.|Maybe Omer should do it.');
  }
  const a = active();
  await say(k, 'Omer steps up. The crowd goes quiet...');
  a.face = -1;
  G.camTarget = 480;
  lose(k, 'ball');
  a.pose = 'kick';
  Sound.play('kick');
  const from = [a.x - 34, a.y - 34];
  await tween(330, q => {
    G.flying = { id: 'ball', x: lerp(from[0], 132, q), y: lerp(from[1], 34, q) - Math.sin(q * Math.PI) * 26, r: q * -9, s: 0.62 };
  });
  a.pose = null;
  Sound.play('thud');
  S.snack = 'air';
  await tween(950, q => {
    G.flying = { id: 'snack', x: lerp(132, 646, q), y: lerp(28, 200, q * q) - Math.sin(q * Math.PI) * 22, r: q * 12.8, s: 1.05 };
  });
  G.flying = null;
  S.snack = 'dad';
  S.ball = 'couch';
  Sound.play('thud');
  G.shake = 3;
  await wait(220);
  G.shake = 0;
  await say('dad', 'Oof... mmm... crunchy blanket...');
  a.face = 1;
  await say(k, 'GOOOOAL! ...In the wrong net.');
  G.camTarget = null;
  return undefined;
}

async function callDad(k) {
  if (k !== 'alma') return say(k, 'Only Alma knows the password. It is not "password". I checked.');
  const a = active();
  a.hold = 'phone';
  await say(k, "Let's play Mom's ringtone. Volume: maximum.");
  Sound.play('ring');
  await wait(800);
  S.dadAlarm = true;
  G.shake = 2.5;
  await wait(250);
  G.shake = 0;
  await say('dad', "I'M NOT SLEEPING!|I'M RESTING MY EYES!");
  if (S.snack === 'dad') {
    S.snack = 'air';
    await tween(480, q => {
      G.flying = { id: 'snack', x: lerp(650, 712, q), y: lerp(205, 360, q * q) - Math.sin(q * Math.PI) * 30, r: 0.3 + q, s: 0.95 };
    });
    G.flying = null;
    S.snack = 'floor';
    Sound.play('thud');
  }
  await say('dad', 'The kids are in the bath... everything is... under cont...');
  S.dadAlarm = false;
  await wait(400);
  a.hold = null;
  await say(k, S.snack === 'floor' ? 'And he dropped the Bamba. I am a genius.' : 'His arms fly right up every time. Good to know.');
  return undefined;
}

async function grabFromDad(k) {
  await say(k, 'Nice and easy...');
  active().pose = 'reach';
  await wait(350);
  await say('dad', 'Mmm... no... my crunchy blanket...');
  active().pose = null;
  await say(k, { alma: 'He is hugging it. I need him to throw his arms in the air.', omer: 'His grip is unbelievable. He should be a goalkeeper.', yanai: 'He is cuddling it like a teddy. Alma could wake him up a bit.' }[k]);
}

async function takeSnack(k) {
  S.snack = 'taken';
  gain(k, 'snack');
  await say(k, 'One royal snack. Slightly sat on.');
}

async function reachUnder(k) {
  if (S.ball !== 'couch') return say(k, 'Only dust now. The dust has a name. It is Gary.');
  if (k === 'alma') return say(k, 'My head does not fit. My hair does not even fit in the bathroom.|We need somebody smaller.');
  if (k === 'omer') return say(k, 'I got my arm in. Something licked it.|Yanai is the one who fits under there.');
  const a = active();
  await say(k, 'Going in! Tell my teddy I love him!');
  a.pose = 'crawl';
  a.y = 352;
  await wait(900);
  await say(k, 'It is dark! I found a sock! And another sock!|And... oh! Treasure!');
  S.ball = 'taken';
  a.pose = null;
  a.y = 366;
  gain(k, 'ball');
  await say(k, "Omer's football! He has been crying about it for a week.");
  return undefined;
}

async function throwDuck(k, line) {
  const a = active();
  await say('negev', line);
  Sound.play('squeak');
  const to = [a.x, a.y - BUILD[k].height * 0.86 * depth(a.y)];
  await tween(420, q => {
    G.flying = { id: 'duck', x: lerp(700, to[0], q), y: lerp(170, to[1], q) - Math.sin(q * Math.PI) * 60, r: q * 14, s: 0.8 };
  });
  Sound.play('squeak');
  a.tilt = -0.35 * a.face;
  await tween(380, q => {
    G.flying = { id: 'duck', x: to[0] - q * 60, y: to[1] + q * q * 240, r: 14 - q * 9, s: 0.8 };
  });
  a.tilt = 0;
  G.flying = null;
  S.ducks++;
  await say(k, ['Ow. Duck.', 'Why are there so MANY ducks?', 'He is getting better at this.', 'I should have ducked. Get it?'][(S.ducks - 1) % 4]);
}

async function feedKing(k) {
  await say(k, 'Your Majesty. A gift from your loyal subjects.');
  active().pose = 'reach';
  await wait(350);
  lose(k, 'snack');
  active().pose = null;
  Sound.play('fanfare');
  await say('negev', 'BAMBA!');
  await say('negev', 'Nom nom nom nom nom.|Good peasant.');
  S.fed = true;
  await say(k, 'So... can we have the bucket now?');
  await say('negev', 'OKAY! Hnnng... HNNNNG...');
  await say('negev', 'STUCK.');
  await say(k, 'Oh no. It is really on there.|We need something slippery.');
}

async function soapKing(k) {
  if (!S.fed) {
    await throwDuck(k, 'NO WASH!');
    return say(k, 'He will not let us near him while he is hungry.');
  }
  if (S.foam) return say(k, 'Any more and we will lose him completely.');
  await say(k, 'Hold still, Your Slipperiness.');
  active().pose = 'reach';
  Sound.play('slosh');
  await wait(650);
  S.foam = true;
  active().pose = null;
  lose(k, 'shampoo');
  await say('negev', 'TICKLES! HEE HEE HEE!');
  return say(k, 'That bucket is now the most slippery thing in the country.|Time to PULL.');
}

async function pullBucket(k) {
  if (!S.fed) return throwDuck(k, 'MINE! MY CROWN!');
  if (!S.foam) {
    active().pose = 'push';
    Sound.play('strain');
    await tween(600, q => {
      actors.negev.tilt = Math.sin(q * 30) * 0.05;
    });
    actors.negev.tilt = 0;
    active().pose = null;
    await say('negev', 'STUUUUCK.');
    return say(k, 'It is sealed like a jar of pickles. It needs something slippery.');
  }
  return cutscene(() => finale(k));
}

async function pushLock(k) {
  if (S.cabinet) return say(k, 'It is open. Let us never close it again.');
  if (S.holder === k) return say(k, 'I AM pushing. Somebody else has to pull!');
  if (S.holder) return say(k, `${NAMES[S.holder]} is already on button duty. I should PULL.`);
  S.holder = k;
  active().pose = 'push';
  active().face = 1;
  Sound.play('click');
  return say(k, 'I am holding the button in! Now somebody ELSE has to pull the handle!');
}

async function pullLock(k) {
  if (S.cabinet) return say(k, 'It is already open. We won. Let it go.');
  if (S.holder === k) return say(k, 'I cannot push AND pull. I am one child.|Somebody else has to pull.');
  if (!S.holder) return say(k, 'It will not open unless somebody holds that red button in.');
  const friend = S.holder;
  Sound.play('strain');
  active().pose = 'push';
  await wait(500);
  S.cabinet = true;
  active().pose = null;
  S.holder = null;
  actors[friend].pose = null;
  Sound.play('door');
  await say(friend, 'We did it! Together!');
  return say(k, 'Do not tell anyone we cooperated. They will expect it every day.');
}

function kingTalk(k) {
  const title = { alma: 'Your Majesty, please take off the bucket.', omer: 'Bro. Bucket. Off.', yanai: 'Can I be king after you?' }[k];
  return converse(k, () => [
    {
      say: title,
      then: () => say('negev', S.fed ? 'WANT TO! STUCK!' : k === 'yanai' ? 'NO! ME KING! YOU DUCK!' : 'NO! KING!'),
    },
    {
      say: S.fed ? 'How was the Bamba, sire?' : 'What does the king desire?',
      then: async () => {
        await say('negev', S.fed ? 'GONE. VERY SAD.' : 'BAMBA!');
        if (!S.fed) await say(k, 'Of course. A snack. Dad hides it somewhere high up in the living room.');
      },
    },
    {
      say: 'Do you know what a bath is?',
      then: async () => {
        await say('negev', 'WATER BAD. WATER WET.');
        await say(k, 'I mean... he is not wrong.');
      },
    },
    {
      say: 'We shall leave you, Your Bucketness.',
      end: true,
      then: async () => {
        await say('negev', 'BYE-BYE, PEASANT.');
        await say(k, 'WHERE did he learn "peasant"?');
      },
    },
  ]);
}

function dadTalk(k) {
  return converse(k, () => [
    { say: 'Dad? Negev is king of the bathroom now.', then: () => say('dad', 'Mmm... tell him... no phones at the table...') },
    { say: 'Dad, can we have ice cream for dinner?', then: () => say('dad', 'Ask your mother... zzz...') },
    { say: 'Dad, the goldfish is driving the car.', then: () => say('dad', 'Seatbelts... everyone... zzz...|...We have a goldfish?') },
    { say: 'Sleep well, Dad.', end: true, then: () => say('dad', 'Not sleeping...') },
  ]);
}

const spot = (id, room, name, rect, walk, def, on, extra = {}) => ({
  id, room, def, on, label: typeof name === 'function' ? name : () => name,
  rect: typeof rect === 'function' ? rect : () => rect, walk: typeof walk === 'function' ? walk : () => walk, ...extra,
});

const bathSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'bath', name, rect, walk, def, on, extra);
const homeSpot = (id, name, rect, walk, def, on, extra) => spot(id, 'living', name, rect, walk, def, on, extra);
const toBath = () => enterRoom(active(), 'bath', 92, 374, 1);
const toLiving = () => enterRoom(active(), 'living', 1190, 366, -1);

const SPOTS = [
  homeSpot('window', 'window', [262, 40, 162, 172], [336, 362], 'look', {
    look: { alma: 'A full moon. Excellent for drama.', omer: 'It is dark. Mom gets home at eight. We are so dead.', yanai: 'The moon is following me. It always does.' },
    open: { all: "Dad says we are not heating the whole neighbourhood." },
  }),
  homeSpot('cat', 'suspicious cat', [352, 150, 66, 54], [380, 362], 'look', {
    look: { alma: 'That is not our cat.|We do not have a cat.', omer: 'It knows what I did.', yanai: 'Kitty! Its eyes go wherever I go!' },
    talk: async k => {
      await say(k, 'Psst. Cat. Any advice?');
      await wait(700);
      await say(k, 'It says: "Less talking, more snacks."');
    },
    pickup: { all: 'You do not pick up a cat like that. It picks you.' },
  }),
  homeSpot('bookcase', 'bookcase', [34, 64, 192, 256], [166, 366, -1], 'look', {
    look: { alma: 'I have read all of these. Twice. One of them was the phone book.', omer: 'Books. They are like videos, but you are the battery.', yanai: 'My trophy is there! I won it for "taking part very loudly".' },
    push: { all: 'If it falls, everything falls. Including my weekend.' },
    pull: { all: 'I already have one thing on top of my list. I do not need a bookcase on top of ME.' },
    useWith: { ball: k => (S.snack === 'shelf' ? kickBall(k) : say(k, 'The bookcase has suffered enough.')) },
  }),
  homeSpot('snackShelf', 'Bamba, way up high', [96, 0, 70, 64], k => [k === 'omer' ? 330 : 170, 372, -1], 'look', {
    look: { all: 'The secret Bamba! On top of the bookcase, where no child can ever reach it.|That is what Dad THINKS.' },
    pickup: {
      alma: 'I am tall. I am not THAT tall.|We have to knock it down somehow.',
      omer: 'I climbed it once. Then it climbed me.|But if I had my football...',
      yanai: 'I need longer arms. Or a growth spurt in the next ten seconds.',
    },
    useWith: { ball: kickBall },
  }, { when: () => S.snack === 'shelf' }),
  homeSpot('painting', "Grandma's painting", [594, 38, 136, 108], [660, 366], 'look', {
    look: { alma: "Grandma painted it. It is called 'Sir Pickle, Undefeated'.", omer: 'A pickle with a moustache. Best art in the world.', yanai: 'He looks like my teacher.' },
    talk: { all: 'Good evening, Sir Pickle. ...He is too important to answer.' },
    pull: { all: 'No secret safe behind it. Just more wall. Boo.' },
  }),
  homeSpot('clock', 'cuckoo clock', [828, 30, 90, 140], [872, 366], 'look', {
    look: { all: 'Twenty to eight! Mom is home at eight sharp.|The cuckoo quit last year. Creative differences.' },
    open: { all: 'The cuckoo left a note: "Too loud here."' },
  }),
  homeSpot('tv', 'television', [926, 104, 172, 216], [1000, 364], 'look', {
    look: { alma: 'Dad says it is "still perfectly good". It is older than Dad.', omer: 'Nil-nil. Ninetieth minute. And nobody is watching but me.', yanai: 'The tiny people are playing football in there again!' },
    use: { all: 'The remote is under Dad. The remote belongs to Dad now.' },
    push: { all: 'You have to hit it on the side. It is called engineering.' },
  }),
  homeSpot('couch', 'couch', [446, 178, 474, 142], [740, 366], 'look', {
    look: { all: 'The couch. It eats coins, socks and fathers.' },
    use: { all: 'There is a Dad on it. He takes up all of the couch, and also the idea of the couch.' },
    push: { all: 'With Dad on it? I would need a crane.' },
  }),
  homeSpot('lamp', 'lamp', [420, 156, 62, 92], [450, 362], 'look', {
    look: { all: 'A warm, cosy light. It makes everybody look ten percent nicer.' },
    push: { all: 'On. Off. On. Off. Okay, I am done.' },
    use: { all: 'On. Off. On. Off. Okay, I am done.' },
  }),
  homeSpot('under', () => (S.ball === 'couch' ? 'something round under the couch' : 'under the couch'), [482, 320, 396, 30], [566, 364], 'pickup', {
    look: k => say(k, S.ball === 'couch' ? 'There is something round under there. It is looking at me.' : 'Dust, socks and one brave raisin.'),
    pickup: reachUnder, use: reachUnder, pull: reachUnder,
    open: { all: 'It is already open. That is the scary part.' },
  }),
  homeSpot('dad', 'Dad', [498, 186, 200, 92], [474, 368, 1], 'talk', {
    look: { alma: 'Dad said he would "just rest his eyes for one minute". That was an hour ago.', omer: 'He is snoring the national anthem.', yanai: 'Dad is off. Somebody find the button.' },
    talk: dadTalk,
    push: { all: 'He wobbled. He did not wake up. He is like a warm jelly.' },
    pull: { all: 'I pulled his sock. I will never do that again.' },
    pickup: { all: 'He used to carry me to bed. I am not returning the favour.' },
    give: { snack: "He had his chance.", any: { all: 'He is asleep. Best present he ever got.' } },
    useWith: { phone: callDad, ball: { all: 'I am brave. I am not THAT brave.' } },
  }),
  homeSpot('snackDad', "Bamba in Dad's arms", [618, 160, 58, 62], [740, 362, -1], 'pickup', {
    look: { all: 'The Bamba landed on Dad. He is holding it like a baby.' },
    pickup: grabFromDad, pull: grabFromDad,
    useWith: { phone: callDad },
  }, { when: () => S.snack === 'dad' }),
  homeSpot('snackFloor', 'Bamba', [680, 340, 66, 38], [756, 376, -1], 'pickup', {
    look: { all: 'On the floor. Five-second rule. Starting... NOW.' },
    pickup: takeSnack,
  }, { when: () => S.snack === 'floor' }),
  homeSpot('lego', 'toy bricks', [986, 342, 76, 32], [1080, 380, -1], 'look', {
    look: { all: 'The most dangerous object in any house.' },
    pickup: { alma: 'Whoever spilled them picks them up. That is the law.', omer: 'Those are Yanai\'s.', yanai: 'Those are Omer\'s.' },
    use: { all: 'I stepped on one once. I saw the future.' },
    push: { all: 'OW! I knew that would happen, and I did it anyway.' },
  }),
  homeSpot('toBath', 'bathroom door', [1122, 26, 140, 296], [1192, 360, 1], 'open', {
    walk: toBath, open: toBath, use: toBath, push: toBath,
    look: { alma: "'No bath alowd.' The spelling is also a crime.", omer: 'The sign says KINGDOM. It used to say BATHROOM.', yanai: 'I helped him write the sign! ...I mean, what sign?' },
    close: { all: 'It does not close. Negev removed "the concept of closing".' },
  }),

  bathSpot('toLiving', 'living room door', [14, 66, 124, 258], [80, 362, -1], 'open', {
    walk: toLiving, open: toLiving, use: toLiving, push: toLiving,
    look: { all: 'Back to the living room. And the snoring.' },
  }),
  bathSpot('mirror', 'mirror', [180, 54, 158, 140], [258, 362], 'look', {
    look: { alma: 'Looking good, Alma. Tired, but good.', omer: 'Who is that handsome guy? Oh, hello.', yanai: 'Hi me! Nice gap!' },
    talk: { all: 'Mirror, mirror, on the wall... who left toothpaste on you? Oh. Me.' },
  }),
  bathSpot('sink', 'sink', [168, 196, 144, 56], [244, 362], 'look', {
    look: { all: 'Drip. Drip. Drip. It is the only clean thing in here.' },
    use: { alma: 'Washed. Twenty seconds. With singing.', omer: 'I washed my hands last week.', yanai: 'I am saving this dirt. It is from a good day.' },
  }),
  bathSpot('brushes', 'toothbrushes', [312, 180, 30, 54], [326, 362, -1], 'look', {
    look: { alma: 'Mine is the dry one. Wait. Why is MINE the dry one?', omer: 'One of these has been used on the cat. I forgot which.', yanai: 'I have less teeth, so I finish faster.' },
    pickup: { all: 'If I pick it up, I will have to brush. No deal.' },
  }),
  bathSpot('cabinet', 'child-proof cabinet', [182, 254, 152, 80], (k, v) => (v === 'push' ? [206, 366, 1] : [316, 372, -1]), 'look', {
    look: {
      alma: "'CHILD-PROOF. One child must PUSH the button while another child PULLS the handle.'|'So it will never be opened.' Wow. Rude.",
      omer: 'Child-proof. I am a child. Here is the proof.',
      yanai: 'It says... P... U... "Pumpkin"!|Maybe Alma should read it.',
    },
    push: pushLock, pull: pullLock, open: pullLock,
    use: { all: 'Use it how? There is a button to PUSH and a handle to PULL.' },
    close: { all: 'Never again.' },
  }),
  bathSpot('shampoo', 'slippery shampoo', [284, 270, 40, 54], [340, 372, -1], 'pickup', {
    look: { all: 'Slippo Shampoo. The most slippery substance known to kids.' },
    pickup: async k => {
      S.shampoo = 'taken';
      gain(k, 'shampoo');
      await say(k, 'Got it! Whoops. Got it! Whoops. GOT it.');
    },
  }, { when: () => S.cabinet && S.shampoo === 'cabinet' }),
  bathSpot('porthole', 'round window', [376, 58, 96, 94], [424, 362], 'look', {
    look: { all: 'Dad put in a ship window. We are six kilometres from the sea.' },
  }),
  bathSpot('toilet', 'toilet', [384, 164, 92, 174], [440, 366], 'look', {
    look: { alma: 'Somebody left the seat up. I have four suspects.', omer: 'The thinking chair.', yanai: 'This is where I do my best singing.' },
    use: { all: 'Not with the whole internet watching.' },
    push: async k => {
      Sound.play('slosh');
      await say(k, 'WHOOOSH! Never gets old.');
    },
    close: { all: 'Closed. Mom would cry with joy.' },
    open: { all: 'I have seen enough horror for one evening.' },
  }),
  bathSpot('shower', 'shower', [530, 10, 84, 160], [560, 362], 'look', {
    look: { all: 'The royal rain machine. Currently illegal.' },
    use: async k => throwDuck(k, 'NO RAIN!'),
    pull: async k => throwDuck(k, 'NO RAIN!'),
  }),
  bathSpot('towel', 'towel', [844, 88, 74, 92], [878, 366], 'look', {
    look: { all: 'Fluffy, dry and full of hope.' },
    pickup: { all: 'Later. First we need a wet child to put in it.' },
  }),
  bathSpot('tub', 'Kastle Negev', [510, 240, 404, 94], [600, 366], 'look', {
    look: { alma: "It was a bathtub. Now it is a 'kastle'. With a K.", omer: 'Zero water. One hundred ducks. Great defence.', yanai: 'I want to live there.' },
    use: async k => throwDuck(k, 'NO ENTER!'),
    push: { all: 'It is a castle. You need at least a catapult.' },
  }),
  bathSpot('ducks', 'royal duck guards', [524, 196, 112, 44], [572, 364], 'look', {
    look: { all: 'The royal guard. They squeak when they are angry.' },
    pickup: async k => throwDuck(k, 'MY DUCKS!'),
    talk: async k => {
      await say(k, 'At ease, soldiers.');
      Sound.play('squeak');
    },
    push: async k => {
      Sound.play('squeak');
      await say(k, 'Squeak. Ha. Squeak. Ha ha.');
    },
  }),
  bathSpot('negev', 'King Negev', [664, 136, 112, 102], [600, 366, 1], 'talk', {
    look: { alma: 'Negev. Two years old. Already a dictator.', omer: 'He has a bucket, a toilet brush and no fear.', yanai: 'He is my hero.' },
    talk: kingTalk,
    give: {
      snack: feedKing,
      sandwich: async k => {
        await say('negev', 'BLEH! THAT POISON!');
        await say(k, 'He licked the bathroom floor yesterday, and THIS is where he draws the line.');
      },
      tooth: async k => {
        await say('negev', 'OOOH. TINY ROCK.');
        await say(k, 'On second thought, give it back.');
      },
      shampoo: soapKing,
      any: async k => throwDuck(k, 'NO WANT!'),
    },
    useWith: {
      shampoo: soapKing, snack: feedKing,
      phone: async k => {
        await say(k, 'Smile, Your Majesty!');
        await say('negev', 'CHEEEESE!');
        await say(k, 'This one is for his wedding.');
      },
      ball: async k => throwDuck(k, 'NO FOOTBALL IN KASTLE!'),
    },
    pickup: async k => throwDuck(k, 'NO CARRY KING!'),
    push: async k => throwDuck(k, 'NO PUSH KING!'),
    pull: pullBucket,
  }),
  bathSpot('bucket', 'bucket crown', [656, 42, 108, 94], [606, 366, 1], 'look', {
    look: k => say(k, S.foam ? 'Covered in foam. One good PULL should do it.' : S.fed ? 'He WANTS it off now. It is just stuck.' : 'A blue sandcastle bucket. He put it on at noon and declared himself king.'),
    pickup: pullBucket, pull: pullBucket, open: pullBucket,
    push: { all: 'Pushing it further on is the opposite of the plan.' },
    useWith: { shampoo: soapKing, ball: async k => throwDuck(k, 'NO HIT CROWN!') },
    give: { snack: feedKing, shampoo: soapKing },
  }),
];

function hintText() {
  const someone = i => KIDS.find(k => has(k, i));
  if (S.foam) return ['The bucket is slippery now...', 'PULL the bucket crown!'];
  if (S.fed) {
    const s = someone('shampoo');
    if (s) return ['Something slippery would free that bucket.', `${NAMES[s]} should USE the shampoo with the bucket crown.`];
    if (S.cabinet) return ['The cabinet is open!', 'PICK UP the shampoo.'];
    if (S.holder) return [`${NAMES[S.holder]} is holding the button.`, 'Switch to another kid in the bathroom and PULL the cabinet.'];
    return ['What slippery things are in a bathroom cabinet?', 'One kid should PUSH the cabinet. Then switch kids and PULL it.'];
  }
  const s = someone('snack');
  if (s) return ['The king is hungry.', `${NAMES[s]} should GIVE the Bamba to King Negev.`];
  if (S.snack === 'floor') return ['Dad dropped something!', 'PICK UP the Bamba from the floor.'];
  if (S.snack === 'dad') return ['What would make Dad throw his arms up?', "Alma should USE her phone with Dad."];
  const b = someone('ball');
  if (b === 'omer') return ['That Bamba needs a good kick.', 'Omer should USE the football with the Bamba up high.'];
  if (b) return ['Who is the best kicker in the family?', `${NAMES[b]} should GIVE the football to Omer.`];
  return ['Everybody can do something special. Who is small enough to fit under the couch?', 'Yanai should PICK UP the round thing under the couch.'];
}

const HINT_ROOMS = [
  ["Mom and Dad's room", "Mom and Dad's room"], ['dryer', 'the laundry room'], ['washing machine', 'the laundry room'],
  ["Dad's bathroom", "Dad's bathroom"], ['PARENTS', "Dad's bathroom"], ["kids' room", "the kids' room"], ['landing', 'the landing'],
  ['hall', 'the hall'], ['kitchen', 'the kitchen'], ['pantry', 'the kitchen'], ['fridge', 'the kitchen'],
  ['bathroom', 'the bathroom'], ['living room', 'the living room'], ['laundry room', 'the laundry room'],
];

function hintWhoAndWhere(clear) {
  const who = KIDS.filter(k => new RegExp(`\\b${NAMES[k]}\\b(?!'s)`).test(clear));
  const room = HINT_ROOMS.find(([word]) => clear.includes(word));
  const parts = [];
  if (who.length === 1) parts.push(`This one is a job for ${NAMES[who[0]]}.`);
  if (who.length > 1) parts.push(`${who.map(k => NAMES[k]).join(' and ')} have to work together.`);
  if (room) parts.push(`Look in ${room[1]}.`);
  return parts.join(' ') || null;
}

const HINTS_PER_WINDOW = 2;
const HINT_WINDOW_MS = 10 * 60 * 1000;

function recentHintTimes() {
  const now = Date.now();
  return JSON.parse(localStorage.getItem('hintTimes') || '[]').filter(t => now - t < HINT_WINDOW_MS);
}

function hintsLeft() {
  return HINTS_PER_WINDOW - recentHintTimes().length;
}

function minutesUntilNextHint() {
  return Math.ceil((Math.min(...recentHintTimes()) + HINT_WINDOW_MS - Date.now()) / 60000);
}

async function giveHint() {
  if (G.mode !== 'play' || G.busy) return skipLine();
  if (hintsLeft() <= 0) return openSettings();
  localStorage.setItem('hintTimes', JSON.stringify([...recentHintTimes(), Date.now()]));
  const [soft, clear] = { 1: hintText, 2: hintText2, 3: hintText3 }[S.chapter]();
  const steps = [soft, hintWhoAndWhere(clear), clear].filter(Boolean);
  S.hintStep = S.lastHint === clear ? Math.min((S.hintStep || 0) + 1, steps.length - 1) : 0;
  S.lastHint = clear;
  G.busy = true;
  updateUi();
  await say(S.chapter === 2 ? 'dad' : S.active, steps[S.hintStep]);
  G.busy = false;
  return setVerb(null);
}

async function intro() {
  S.active = 'alma';
  G.viewRoom = 'living';
  G.fade = 1;
  G.camTarget = 560;
  G.cam = 80;
  for (const k of KIDS) actors[k].face = 1;
  await fadeTo(0);
  S.dadAlarm = true;
  await say('dad', 'Kids, please give Negev his bath.|I will just rest my eyes for ONE minute.');
  S.dadAlarm = false;
  await wait(900);
  await say('omer', 'And he is gone.');
  Sound.play('crash');
  G.shake = 4;
  await wait(650);
  G.shake = 0;
  await say('negev', 'NO BATH! ME KING!');
  await say('alma', 'That was Negev.');
  await say('yanai', 'That was AWESOME.');
  await fadeTo(1);
  G.viewRoom = 'bath';
  G.camTarget = 480;
  await fadeTo(0);
  Sound.play('fanfare');
  await say('negev', 'THIS MY BUCKET!|THIS MY KASTLE!');
  await say('negev', 'NO BATH! EVER! HA! HA! HA!');
  await fadeTo(1);
  G.viewRoom = null;
  G.camTarget = 560;
  G.cam = 80;
  await fadeTo(0);
  await say('alma', 'Mom is home at eight. If he still has a bucket on his head, we are all in trouble.');
  await say('omer', 'So we take the bucket off the king.');
  await say('yanai', 'And then I can be king?');
  await say('alma', 'No.');
}

async function momComesHome() {
  const mom = actors.mom;
  Object.assign(mom, { room: 'bath', x: 30, y: 390, face: 1 });
  Sound.play('door');
  for (const kid of KIDS) Object.assign(actors[kid], { pose: null, face: -1 });
  await walkTo(mom, 120, 392);
  await say('mom', 'I am home! ...Why is Dad wearing a bucket?');
  await say('mom', 'Never mind. Everybody to bed. Now.');
  actors.dad.face = -1;
  await say('mom', 'I have an early shift tomorrow. The morning is all yours.');
  await say('dad', 'Easy. How hard can one morning be?');
}

async function finale(k) {
  const others = KIDS.filter(q => q !== k);
  const puller = active();
  puller.pose = 'push';
  Sound.play('strain');
  await say(k, 'It is moving! It is MOVING! I need more kids!');
  others.forEach((q, i) => {
    const a = actors[q];
    dropHold(q);
    if (a.room !== 'bath') Object.assign(a, { room: 'bath', x: 70 - i * 10, y: 372 });
    a.run = true;
  });
  await Promise.all([walkTo(puller, 606, 366), walkTo(actors[others[0]], 526, 372), walkTo(actors[others[1]], 448, 378)]);
  for (const q of KIDS) Object.assign(actors[q], { face: 1, pose: 'push', run: false });
  await say(others[0], 'It is like the story with the giant turnip!');
  await say(others[1], 'Less story! More PULL!');
  for (let i = 0; i < 3; i++) {
    Sound.play('strain');
    const word = ['HEAVE!', 'HEAAAVE!', 'HEEEAAAAVE!'][i];
    const pull = tween(900, q => {
      for (const kid of KIDS) actors[kid].tilt = -Math.sin(q * Math.PI) * (0.1 + i * 0.06);
      actors.negev.tilt = -Math.sin(q * Math.PI) * (0.05 + i * 0.04);
      G.shake = i * 1.2 * Math.sin(q * Math.PI);
    });
    await Promise.all([pull, say(KIDS[i], word)]);
  }
  Sound.play('pop');
  S.bare = true;
  G.shake = 6;
  for (const kid of KIDS) Object.assign(actors[kid], { pose: 'fall', tilt: 0 });
  await tween(1300, q => {
    G.flying = { id: 'bucket', x: lerp(706, 60, q), y: 120 - Math.sin(q * Math.PI) * 90 + q * 60, r: -q * 16, s: 1 - q * 0.35 };
    G.shake = 6 * (1 - q);
  });
  G.flying = null;
  G.shake = 0;
  Sound.play('crash');
  await wait(700);
  await say('dad', 'OW.');
  for (const kid of KIDS) actors[kid].pose = null;
  await say('yanai', 'He has HAIR!');
  await say('negev', 'WOW. HEAD COLD.');
  await wait(400);
  await say('negev', 'BATH NOW?');
  await say('alma', 'He... wants... a bath?');
  await say('omer', 'We could have just ASKED?!');
  S.dadAway = true;
  Object.assign(actors.dad, { room: 'bath', x: 40, y: 382, face: 1 });
  Sound.play('door');
  await walkTo(actors.dad, 210, 384);
  for (const kid of KIDS) actors[kid].face = -1;
  await say('dad', 'Who turned off the lights?');
  await say('dad', '...Oh. This is actually very comfortable.');
  Sound.play('fanfare');
  await say('dad', 'NO BATH! ME KING!');
  for (const kid of KIDS) actors[kid].pose = 'up';
  await say(k, 'NOT AGAIN!');
  await wait(500);
  await momComesHome();
  await wait(300);
  await nightPassesOutside();
  S.ended = true;
}

async function nightPassesOutside() {
  G.mode = 'end';
  const o = { p: 0, cx: 424, cy: 104, fx: BATH_WINDOW.x, fy: BATH_WINDOW.y, z: 8, iris: 35, veil: 1 };
  G.zoom = { x: 424, y: 104, s: 1 };
  G.outro = o;
  await tween(1500, q => {
    G.zoom.s = 1 + 17 * q ** 2.4;
    o.iris = 35 * G.zoom.s;
    o.veil = 1 - ramp(q, 0.2, 0.7);
    o.z = 8 - q;
  });
  G.zoom = null;
  o.iris = null;
  $('tools').hidden = true;
  $('panel').hidden = true;
  $('ending').hidden = false;
  let before = 0;
  const passed = mark => before < mark && o.p >= mark;
  await tween(13000, q => {
    o.p = q;
    const k = easeOut(ramp(q, 0, 0.2));
    o.z = lerp(7, 1.07, k) - 0.068 * ramp(q, 0.2, 1);
    o.cx = lerp(424, 480, k);
    o.cy = lerp(104, 210, k);
    o.fx = lerp(BATH_WINDOW.x, 480, k);
    o.fy = lerp(BATH_WINDOW.y, 210, k);
    if (lightsOutAt.some(passed)) Sound.play('click');
    if (passed(0.36)) $('ending').className = 'night';
    if (passed(0.62)) $('ending').className = '';
    if (passed(0.8)) Sound.play('rooster');
    if (passed(0.84)) $('ending').className = 'morning';
    before = q;
  });
  $('ending').className = 'morning';
}

