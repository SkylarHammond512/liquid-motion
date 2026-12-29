// The 100 dumbbell (D) and band (B) moves.
// Each line is: id, name, where you feel it, body parts, position, gear, weight, tips, extras. See moves-stretch.js.
const out = [],
  R = (id, n, f, g, t, p, e, w, c, o = {}) =>
    out.push({
      id,
      n,
      f,
      g: g.split(' '),
      t,
      p,
      e: [t === 'd' ? 'Dumbbells' : 'Band', ...(e ? e.split(',') : [])],
      w,
      c,
      sets: 3,
      reps: '8-12',
      secs: 45,
      rest: 45,
      ...o,
    });
const D = (id, n, f, g, p, e, w, c, o) => R(id, n, f, g, 'd', p, e, w, c, o),
  B = (id, n, f, g, p, e, w, c, o) => R(id, n, f, g, 'b', p, e, w, c, o);
const side = { sides: true, secs: 40 },
  turn = { sides: true, secs: 40, bySide: true };
const hi = { reps: '12-15' };
// ---- dumbbell legs
D(
  'goblet-squat',
  'Goblet squat',
  'thighs and butt',
  'quads butt core',
  'stand',
  '',
  'one 20-25 lb',
  [
    'Hold one dumbbell upright against your chest.',
    'Sit down between your knees with your chest up.',
    'Keep your heels down and your knees in line with your toes.',
  ],
  { a: 'leg legs glute' },
);
D(
  'squat-to-bed',
  'Squat to the bed',
  'thighs and butt',
  'quads butt',
  'stand',
  'Bed',
  'one 20-25 lb',
  [
    'Hold one dumbbell at your chest.',
    'Feet wide, toes turned out, knees in line with toes.',
    'Touch the bed or stop partway, then stand.',
  ],
  { pic: 'squat-bed', a: 'box squat chair leg legs glute' },
);
D(
  'dumbbell-squat',
  'Dumbbell squat',
  'thighs and butt',
  'quads butt',
  'stand',
  '',
  '15-25 lb each hand',
  ['Hold a dumbbell at each side.', 'Sit your hips back and down, chest up.', 'Push the floor away to stand.'],
  { a: 'suitcase squat leg legs glute' },
);
D(
  'front-squat',
  'Dumbbell front squat',
  'front of the thighs and core',
  'quads core butt',
  'stand',
  '',
  '10-20 lb each hand',
  [
    'Rest one end of each dumbbell on your shoulders, elbows forward.',
    'Squat straight down with your chest tall.',
    'Don’t let your elbows drop.',
  ],
  { a: 'leg legs' },
);
D(
  'sumo-squat',
  'Sumo squat',
  'inner thighs and butt',
  'inner butt quads',
  'stand',
  '',
  'one 25 lb',
  [
    'Stand wide with toes turned out, one dumbbell hanging in both hands.',
    'Lower straight down with your back upright.',
    'Press your knees out over your toes.',
  ],
  { a: 'plie wide leg legs groin glute adductor' },
);
D(
  'split-squat',
  'Split squat',
  'thighs and butt',
  'quads butt',
  'stand',
  '',
  '10-15 lb each hand',
  [
    'Take a long step and leave both feet where they are.',
    'Drop your back knee straight down.',
    'Push up through your front heel.',
  ],
  { ...turn, a: 'stationary lunge leg legs glute' },
);
D(
  'bulgarian-split-squat',
  'Bulgarian split squat',
  'thighs and butt',
  'quads butt',
  'stand',
  'Bed',
  '5-15 lb each hand',
  [
    'Rest the top of your back foot on the bed behind you.',
    'Lower straight down over your front foot.',
    'Hold onto a wall until your balance is good.',
  ],
  { ...turn, a: 'rear foot elevated leg legs glute bench' },
);
D(
  'forward-lunge',
  'Forward lunge',
  'thighs and butt',
  'quads butt',
  'stand',
  '',
  '10-15 lb each hand',
  [
    'Step forward and lower until both knees are bent.',
    'Keep your front heel down.',
    'Push off the front foot to come back.',
  ],
  { ...side, a: 'leg legs glute' },
);
D(
  'reverse-lunge',
  'Reverse lunge',
  'butt and thighs',
  'butt quads hams',
  'stand',
  '',
  '10-15 lb each hand',
  [
    'Step straight back and drop that knee toward the floor.',
    'Keep your weight on the front foot.',
    'Drive through the front heel to stand.',
  ],
  { ...side, a: 'backward leg legs glute step back' },
);
D(
  'walking-lunge',
  'Walking lunge',
  'thighs and butt',
  'quads butt',
  'stand',
  '',
  '10-15 lb each hand',
  [
    'Step into a lunge, then bring the back foot through into the next one.',
    'Take steps long enough that your front heel stays down.',
    'Keep your chest up.',
  ],
  { reps: '10', per: 'per leg', secs: 50, a: 'leg legs glute' },
);
D(
  'side-lunge',
  'Side lunge',
  'inner thighs and butt',
  'inner butt quads',
  'stand',
  '',
  'one 10-20 lb',
  [
    'Hold one dumbbell at your chest.',
    'Step wide to the side and sit back into that hip.',
    'Keep the other leg straight, then push back to the middle.',
  ],
  { ...side, a: 'lateral leg legs groin glute adductor cossack' },
);
D(
  'curtsy-lunge',
  'Curtsy lunge',
  'outer hip and butt',
  'butt hips quads',
  'stand',
  '',
  '5-15 lb each hand',
  [
    'Step one foot back and across behind the other.',
    'Bend both knees and keep your hips facing forward.',
    'Stop short if your front knee twists.',
  ],
  { ...side, a: 'curtsey leg legs glute medius' },
);
D(
  'step-ups',
  'Step-ups',
  'thighs and butt',
  'quads butt',
  'stand',
  'Step',
  '10 lb each hand',
  [
    'Whole foot on the step.',
    'Toes mostly forward, knee in line with them.',
    'Drive through the heel and step down slowly.',
  ],
  { ...side, pic: 'step-up', a: 'stair leg legs glute' },
);
D(
  'side-step-up',
  'Side step-up',
  'outer hip and thighs',
  'hips quads butt',
  'stand',
  'Step',
  '5-10 lb each hand',
  [
    'Stand side-on to the step with one foot on it.',
    'Push through that heel until the leg is straight.',
    'Lower slowly and tap the floor.',
  ],
  { ...turn, a: 'lateral stair leg legs glute medius' },
);
D(
  'romanian-deadlift',
  'Romanian deadlift',
  'hamstrings and butt',
  'hams butt lowback',
  'stand',
  '',
  '15-25 lb each hand',
  [
    'Wide stance, dumbbells between your legs.',
    'Push your hips back with a flat back.',
    'Lower only to about knee height.',
  ],
  { pic: 'rdl', a: 'rdl hinge leg legs glute stiff' },
);
D(
  'deadlift',
  'Dumbbell deadlift',
  'butt, hamstrings and back',
  'butt hams lowback',
  'stand',
  '',
  '20-25 lb each hand',
  [
    'Start with the dumbbells on the floor beside your feet.',
    'Sit back, flatten your back and grab them.',
    'Push the floor away and stand tall.',
  ],
  { a: 'pick up hinge leg legs glute' },
);
D(
  'single-leg-rdl',
  'Single-leg deadlift',
  'hamstrings and butt',
  'hams butt',
  'stand',
  'Wall',
  'one 10-20 lb',
  [
    'Hold the weight in the hand opposite your standing leg.',
    'Tip forward as your free leg goes straight back.',
    'Keep your hips level. Touch a wall for balance.',
  ],
  { ...turn, a: 'rdl one leg balance hinge legs glute' },
);
D(
  'kickstand-rdl',
  'Kickstand deadlift',
  'hamstrings and butt',
  'hams butt',
  'stand',
  '',
  '15-20 lb each hand',
  [
    'Put one foot half a step back, on its toes, just for balance.',
    'Push your hips back over the front leg.',
    'Keep your back flat and stand by squeezing your butt.',
  ],
  { ...turn, a: 'b-stance bstance staggered rdl hinge leg legs glute' },
);
D(
  'hip-thrust',
  'Hip thrust',
  'butt',
  'butt hams',
  'bench',
  '',
  'one 25 lb',
  [
    'Sit with your upper back on the edge of a bench, dumbbell on your hips.',
    'Drive through your heels until your body is flat.',
    'Tuck your chin and squeeze at the top.',
  ],
  { ...hi, a: 'glute booty bridge' },
);
D(
  'glute-bridge',
  'Dumbbell glute bridge',
  'butt and hamstrings',
  'butt hams',
  'bed',
  '',
  'one 20-25 lb',
  [
    'Lie on your back, knees bent, dumbbell across your hips.',
    'Push through your heels and lift your hips.',
    'Squeeze at the top without arching your back.',
  ],
  { ...hi, a: 'booty hip raise' },
);
D(
  'calf-raise',
  'Dumbbell calf raise',
  'calves',
  'calves',
  'stand',
  '',
  '15-25 lb each hand',
  [
    'Stand tall with a dumbbell at each side.',
    'Rise straight up onto the balls of your feet.',
    'Pause, then lower slowly.',
  ],
  { reps: '12-20', a: 'heel leg legs' },
);
D(
  'single-leg-calf-raise',
  'One-leg calf raise',
  'calf',
  'calves',
  'stand',
  'Step,Wall',
  'one 10-20 lb',
  [
    'Stand on one foot on a step with your heel hanging off.',
    'Hold a wall with your free hand.',
    'Rise all the way up, then sink slowly.',
  ],
  { ...side, reps: '10-15', a: 'single heel leg' },
);
D(
  'seated-calf-raise',
  'Seated calf raise',
  'low calf',
  'calves',
  'seat',
  'Chair',
  '20-25 lb on each knee',
  [
    'Sit with your feet flat and a dumbbell on each thigh, near the knee.',
    'Lift your heels as high as they go.',
    'Pause, then lower slowly.',
  ],
  { reps: '15-20', a: 'soleus heel leg legs' },
);
D(
  'wall-sit',
  'Weighted wall sit',
  'front of the thighs',
  'quads',
  'stand',
  'Wall',
  'one 10-25 lb',
  [
    'Slide down a wall until your knees are near a right angle.',
    'Rest a dumbbell on your thighs or hold it at your chest.',
    'Keep your whole back on the wall.',
  ],
  { reps: '', secs: 30, a: 'isometric hold leg legs' },
);
D(
  'dumbbell-swing',
  'Dumbbell swing',
  'butt and hamstrings',
  'butt hams lowback',
  'stand',
  '',
  'one 15-25 lb',
  [
    'Hold one dumbbell in both hands and hike it back between your legs.',
    'Snap your hips forward so the weight floats to chest height.',
    'Your hips do the work, not your arms.',
  ],
  { ...hi, a: 'kettlebell cardio hinge glute' },
);
// ---- chest
D(
  'bench-press',
  'Dumbbell bench press',
  'chest and triceps',
  'chest arms shoulders',
  'bench',
  '',
  '15-25 lb each hand',
  [
    'Lie on a bench with your feet flat.',
    'Lower the weights beside your chest, elbows about halfway out.',
    'Press up and slightly in.',
  ],
  { a: 'pec pecs push flat tricep' },
);
D(
  'incline-press',
  'Incline dumbbell press',
  'upper chest and shoulders',
  'chest shoulders arms',
  'bench',
  '',
  '10-20 lb each hand',
  [
    'Set the bench to a low angle.',
    'Lower the weights to the sides of your upper chest.',
    'Press straight up and leave your back on the bench.',
  ],
  { a: 'pec pecs push upper tricep' },
);
D(
  'floor-press',
  'Floor press',
  'chest and triceps',
  'chest arms',
  'floor',
  '',
  '20-25 lb each hand',
  ['Lie on your back with your knees bent.', 'Lower until your upper arms touch the floor.', 'Pause, then press up.'],
  { a: 'pec pecs push tricep bench' },
);
D(
  'chest-fly',
  'Dumbbell chest fly',
  'chest',
  'chest',
  'bench',
  '',
  '5-15 lb each hand',
  [
    'Lie on a bench with the weights over your chest, elbows a little bent.',
    'Open your arms wide until you feel a stretch.',
    'Bring them back together like a hug.',
  ],
  { a: 'pec pecs flye' },
);
D(
  'pullover',
  'Dumbbell pullover',
  'sides of the back and chest',
  'upback chest',
  'bed',
  '',
  'one 10-20 lb',
  [
    'Lie on your back and hold one dumbbell over your chest.',
    'Lower it behind your head with nearly straight arms.',
    'Keep your ribs down, then pull it back over.',
  ],
  { a: 'lats lat pec' },
);
D(
  'renegade-row',
  'Renegade row',
  'core and upper back',
  'core upback arms',
  'floor',
  '',
  '10-20 lb each hand',
  [
    'Start in a push-up position, hands on the dumbbells, feet wide.',
    'Row one weight to your ribs, then the other.',
    'Keep your hips from twisting.',
  ],
  { reps: '6-10', per: 'per arm', a: 'plank push-up abs lats' },
);
// ---- shoulders
D(
  'shoulder-press',
  'Shoulder press',
  'shoulders and triceps',
  'shoulders arms',
  'stand',
  '',
  '10-20 lb each hand',
  [
    'Start with the weights at your shoulders, palms forward.',
    'Press up until your arms are straight.',
    'Squeeze your butt so your back doesn’t arch.',
  ],
  { a: 'overhead military push delts deltoid tricep' },
);
D(
  'arnold-press',
  'Arnold press',
  'shoulders',
  'shoulders arms',
  'stand',
  '',
  '10-15 lb each hand',
  [
    'Start with the weights at your chest, palms facing you.',
    'Turn your palms forward as you press up.',
    'Reverse the turn on the way down.',
  ],
  { a: 'overhead delts deltoid rotate' },
);
D(
  'push-press',
  'Push press',
  'shoulders and thighs',
  'shoulders quads arms',
  'stand',
  '',
  '15-20 lb each hand',
  [
    'Hold the weights at your shoulders.',
    'Dip your knees a few inches, then drive up hard.',
    'Use that push to finish the press.',
  ],
  { reps: '6-10', a: 'overhead power delts leg legs full body' },
);
D(
  'lateral-raise',
  'Lateral raise',
  'sides of the shoulders',
  'shoulders',
  'stand',
  '',
  '5-10 lb each hand',
  ['Lift your arms out to the sides with soft elbows.', 'Stop at shoulder height.', 'Lower slowly. Don’t swing.'],
  { ...hi, a: 'side raise delts deltoid' },
);
D(
  'front-raise',
  'Front raise',
  'front of the shoulders',
  'shoulders',
  'stand',
  '',
  '5-10 lb each hand',
  [
    'Start with the weights in front of your thighs.',
    'Lift your arms straight ahead to shoulder height.',
    'Lower slowly without leaning back.',
  ],
  { ...hi, a: 'delts deltoid' },
);
D(
  'rear-delt-fly',
  'Rear delt fly',
  'back of the shoulders and upper back',
  'shoulders upback',
  'stand',
  '',
  '5-10 lb each hand',
  [
    'Hinge forward with a flat back and let your arms hang.',
    'Lift your arms out to the sides.',
    'Squeeze your shoulder blades. Don’t shrug.',
  ],
  { ...hi, a: 'reverse fly bent over raise rhomboid deltoid posture' },
);
D(
  'upright-row',
  'Upright row',
  'shoulders and tops of the shoulders',
  'shoulders upback',
  'stand',
  '',
  '10-15 lb each hand',
  [
    'Hold the weights in front of your thighs.',
    'Pull them up close to your body, leading with your elbows.',
    'Stop at chest height.',
  ],
  { a: 'traps delts deltoid' },
);
D(
  'shrug',
  'Dumbbell shrug',
  'tops of the shoulders',
  'upback neck shoulders',
  'stand',
  '',
  '20-25 lb each hand',
  [
    'Stand tall with a weight at each side.',
    'Lift your shoulders straight up toward your ears.',
    'Pause, then lower. Don’t roll them.',
  ],
  { ...hi, a: 'traps trapezius' },
);
D(
  'thruster',
  'Thruster',
  'thighs, butt and shoulders',
  'quads butt shoulders',
  'stand',
  '',
  '10-20 lb each hand',
  [
    'Hold the weights at your shoulders and squat.',
    'Stand up fast and press overhead in one move.',
    'Bring the weights to your shoulders before the next squat.',
  ],
  { a: 'squat to press full body cardio leg legs glute' },
);
D(
  'clean-press',
  'Clean and press',
  'whole body',
  'shoulders butt quads upback',
  'stand',
  '',
  '10-20 lb each hand',
  [
    'Lower the weights to knee height with a flat back.',
    'Stand up fast and pull them to your shoulders.',
    'Press overhead, then come down the same way.',
  ],
  { reps: '6-10', secs: 50, a: 'full body power cardio total' },
);
// ---- back
D(
  'one-arm-row',
  'One-arm row',
  'upper back and lat',
  'upback arms',
  'stand',
  'Counter',
  '20-25 lb',
  [
    'Free hand on the counter, lean about 45 degrees or less.',
    'Pull your elbow back past your ribs.',
    'Lower it slowly.',
  ],
  { ...side, pic: 'row', a: 'lats lat pull single' },
);
D(
  'bent-over-row',
  'Bent-over row',
  'upper back and lats',
  'upback arms lowback',
  'stand',
  '',
  '15-25 lb each hand',
  [
    'Hinge forward with a flat back, arms hanging.',
    'Pull both weights toward your hips.',
    'Squeeze your shoulder blades, then lower slowly.',
  ],
  { a: 'lat pull bicep rhomboid' },
);
D(
  'chest-supported-row',
  'Chest-supported row',
  'upper back',
  'upback arms shoulders',
  'bench',
  '',
  '15-25 lb each hand',
  [
    'Lie face down on a bench set at an angle.',
    'Let your arms hang, then row your elbows back.',
    'Keep your chest on the bench.',
  ],
  { a: 'lats lat incline prone pull rhomboid' },
);
// ---- arms
D(
  'curls',
  'Curls',
  'biceps',
  'arms',
  'stand',
  '',
  '10-15 lb each hand',
  ['Elbows by your sides.', 'Lift without swinging or leaning back.', 'Lower slowly.'],
  { pic: 'curl', a: 'bicep front of arm' },
);
D(
  'hammer-curl',
  'Hammer curl',
  'biceps and forearms',
  'arms',
  'stand',
  '',
  '10-20 lb each hand',
  [
    'Hold the weights with your palms facing each other.',
    'Curl up without turning your hands.',
    'Keep your elbows by your sides.',
  ],
  { a: 'bicep forearm brachialis front of arm' },
);
D(
  'concentration-curl',
  'Concentration curl',
  'biceps',
  'arms',
  'seat',
  'Chair',
  '10-15 lb',
  [
    'Sit with your knees wide and one elbow against your inner thigh.',
    'Curl the weight toward your shoulder.',
    'Lower until your arm is nearly straight.',
  ],
  { ...turn, a: 'bicep front of arm' },
);
D(
  'reverse-curl',
  'Reverse curl',
  'tops of the forearms and biceps',
  'arms wrists',
  'stand',
  '',
  '5-10 lb each hand',
  [
    'Hold the weights with your palms facing down.',
    'Curl up with your wrists straight.',
    'Keep your elbows by your sides.',
  ],
  { a: 'forearm bicep grip' },
);
D(
  'overhead-extension',
  'Overhead triceps extension',
  'back of the upper arms',
  'arms',
  'stand',
  '',
  'one 10-20 lb',
  [
    'Hold one dumbbell overhead with both hands.',
    'Bend your elbows and lower it behind your head.',
    'Keep your elbows pointing up and your ribs down.',
  ],
  { a: 'tricep press' },
);
D(
  'triceps-kickback',
  'Triceps kickback',
  'back of the upper arms',
  'arms',
  'stand',
  '',
  '5-10 lb each hand',
  [
    'Hinge forward with your upper arms along your sides.',
    'Straighten your elbows behind you.',
    'Move only at the elbow.',
  ],
  { ...hi, a: 'tricep kick back' },
);
D(
  'skull-crusher',
  'Lying triceps extension',
  'back of the upper arms',
  'arms',
  'bed',
  '',
  '5-15 lb each hand',
  [
    'Lie on your back with the weights over your shoulders.',
    'Bend your elbows and lower the weights beside your head.',
    'Keep your upper arms still.',
  ],
  { a: 'tricep skull crusher skullcrusher' },
);
D(
  'wrist-curl',
  'Wrist curl',
  'inside of the forearms',
  'wrists arms',
  'seat',
  'Chair',
  '5-15 lb each hand',
  [
    'Rest your forearms on your thighs, palms up, hands past your knees.',
    'Curl your wrists up.',
    'Lower slowly and let the weight roll toward your fingers.',
  ],
  { ...hi, a: 'forearm grip flexor hand' },
);
D(
  'reverse-wrist-curl',
  'Reverse wrist curl',
  'tops of the forearms',
  'wrists arms',
  'seat',
  'Chair',
  '5 lb each hand',
  ['Rest your forearms on your thighs, palms down.', 'Lift the backs of your hands.', 'Lower slowly.'],
  { ...hi, a: 'forearm grip extensor tennis elbow hand' },
);
// ---- core and carries
D(
  'suitcase-carry',
  'Suitcase carry',
  'side of your waist and grip',
  'core wrists',
  'stand',
  '',
  '25 lb in one hand',
  ['One dumbbell at your side.', 'Walk tall without leaning.', 'Switch hands when it says to switch sides.'],
  { ...side, reps: '', secs: 30, say: 'Walk', a: 'obliques farmer walk one side' },
);
D(
  'farmers-carry',
  'Farmer’s carry',
  'grip, core and tops of the shoulders',
  'core wrists upback',
  'stand',
  '',
  '25 lb each hand',
  ['Hold a heavy dumbbell at each side.', 'Walk with short, steady steps.', 'Stand tall with your shoulders down.'],
  { reps: '', secs: 40, say: 'Walk', a: 'farmer walk farmers traps forearm' },
);
D(
  'russian-twist',
  'Russian twist',
  'waist and abs',
  'core',
  'floor',
  '',
  'one 5-15 lb',
  [
    'Sit with knees bent and lean back with a flat back.',
    'Turn your chest to move the weight side to side.',
    'Leave your heels down to make it easier.',
  ],
  { reps: '10', per: 'each way', a: 'obliques stomach ab' },
);
D(
  'dumbbell-side-bend',
  'Dumbbell side bend',
  'side of the waist',
  'core',
  'stand',
  '',
  '15-25 lb in one hand',
  [
    'Stand tall with a dumbbell in one hand.',
    'Slide it down your leg, then pull yourself back up.',
    'Don’t lean forward or back.',
  ],
  { ...side, reps: '10-15', a: 'obliques love handles' },
);
D(
  'dumbbell-wood-chop',
  'Dumbbell wood chop',
  'waist, abs and shoulders',
  'core shoulders',
  'stand',
  '',
  'one 10-15 lb',
  [
    'Hold one dumbbell outside one knee with both hands.',
    'Lift it across your body to above the other shoulder.',
    'Turn your hips and let the back heel lift.',
  ],
  { ...turn, a: 'woodchop woodchopper obliques diagonal rotation' },
);
// ---- bands
const mid = 'medium band',
  lt = 'light band',
  hv = 'heavy band';
B(
  'band-squat',
  'Band squat',
  'thighs and butt',
  'quads butt',
  'stand',
  '',
  hv,
  [
    'Stand on the band and hold the handles at your shoulders.',
    'Sit down and back with your chest up.',
    'Stand all the way up against the band.',
  ],
  { ...hi, a: 'leg legs glute front' },
);
B(
  'band-deadlift',
  'Band deadlift',
  'butt, hamstrings and back',
  'butt hams lowback',
  'stand',
  '',
  hv,
  [
    'Stand on the band and grab it low, or hold the handles short.',
    'Push your hips back with a flat back.',
    'Stand tall and squeeze your butt.',
  ],
  { ...hi, a: 'hinge rdl leg legs glute' },
);
B(
  'band-pull-through',
  'Band pull-through',
  'butt and hamstrings',
  'butt hams',
  'stand',
  'Door anchor',
  mid,
  [
    'Anchor the band low and face away, holding it between your legs.',
    'Push your hips back toward the door.',
    'Snap your hips forward to stand. Your arms just hold on.',
  ],
  { ...hi, a: 'hinge glute booty cable' },
);
B(
  'band-good-morning',
  'Band good morning',
  'hamstrings and low back',
  'hams lowback butt',
  'stand',
  '',
  mid,
  [
    'Stand on the band with it across the backs of your shoulders.',
    'Push your hips back with a flat back and soft knees.',
    'Stand back up by squeezing your butt.',
  ],
  { ...hi, a: 'hinge glute' },
);
B(
  'band-side-walk',
  'Band side walk',
  'outer hips and butt',
  'hips butt',
  'stand',
  '',
  mid,
  [
    'Stand on the band, cross it into an X and hold the handles at your hips.',
    'Bend your knees a little and step to one side.',
    'Keep the band tight and your toes forward.',
  ],
  { reps: '10', per: 'each way', a: 'lateral walk monster x-band crab glute medius abductor leg legs' },
);
B(
  'monster-walk',
  'Monster walk',
  'outer hips and butt',
  'hips butt quads',
  'stand',
  'Loop band',
  mid,
  [
    'Put a loop band above your knees and bend them a little.',
    'Step forward and out in wide zigzag steps, then walk back.',
    'Keep your feet apart so the band stays tight.',
  ],
  { reps: '10', per: 'each way', say: 'Walk', a: 'zigzag walk mini band glute medius abductor leg legs' },
);
B(
  'band-kickback',
  'Band kickback',
  'butt',
  'butt hams',
  'stand',
  'Limb cuff,Door anchor,Wall',
  mid,
  [
    'Anchor the band low and clip it to one ankle. Face the door.',
    'Lean forward a little and drive that heel straight back.',
    'Stop before your low back arches.',
  ],
  { ...turn, reps: '12-15', a: 'glute booty hip extension ankle cuff kick back' },
);
B(
  'band-side-kick',
  'Band side leg lift',
  'outer hip',
  'hips butt',
  'stand',
  'Limb cuff,Door anchor,Wall',
  lt,
  [
    'Anchor the band low, stand side-on and clip it to the far ankle.',
    'Lift that leg out to the side.',
    'Stay tall and keep your toes forward.',
  ],
  { ...turn, reps: '12-15', a: 'abduction abductor glute medius ankle cuff leg kick lateral raise' },
);
B(
  'band-inner-thigh',
  'Band inner thigh pull',
  'inner thigh',
  'inner',
  'stand',
  'Limb cuff,Door anchor,Wall',
  lt,
  [
    'Anchor the band low, stand side-on and clip it to the near ankle.',
    'Pull that leg across in front of the other.',
    'Go slowly on the way back.',
  ],
  { ...turn, reps: '12-15', a: 'adduction adductor groin ankle cuff leg' },
);
B(
  'band-knee-drive',
  'Band knee drive',
  'front of the hip',
  'hips core quads',
  'stand',
  'Limb cuff,Door anchor,Wall',
  lt,
  [
    'Anchor the band low, face away and clip it to one ankle.',
    'Pull that knee up to hip height.',
    'Stand tall and lower it slowly.',
  ],
  { ...turn, reps: '10-15', a: 'hip flexor march psoas high knee ankle cuff leg' },
);
B(
  'band-leg-curl',
  'Band leg curl',
  'hamstrings',
  'hams',
  'stand',
  'Limb cuff,Door anchor,Wall',
  lt,
  [
    'Anchor the band low, face the door and clip it to one ankle.',
    'Pull your heel toward your butt.',
    'Keep your knees side by side.',
  ],
  { ...turn, reps: '10-15', a: 'hamstring curl ankle cuff knee flexion' },
);
B(
  'band-leg-extension',
  'Band leg extension',
  'front of the thigh',
  'quads',
  'seat',
  'Limb cuff,Chair,Door anchor',
  lt,
  [
    'Anchor the band low behind your chair and clip it to one ankle.',
    'Straighten that knee all the way.',
    'Lower it slowly.',
  ],
  { ...turn, reps: '10-15', a: 'quadriceps knee ankle cuff leg' },
);
B(
  'band-leg-press',
  'Lying band leg press',
  'thighs and butt',
  'quads butt',
  'bed',
  '',
  hv,
  [
    'Lie on your back with the band around one foot, a handle in each hand.',
    'Start with your knee bent, then push your leg out straight.',
    'Keep your hands still by your chest.',
  ],
  { ...turn, reps: '12-15', a: 'glute leg legs' },
);
B(
  'band-glute-bridge',
  'Band glute bridge',
  'butt and outer hips',
  'butt hips hams',
  'bed',
  'Loop band',
  mid,
  [
    'Lie on your back with a loop band just above your knees.',
    'Lift your hips and press your knees out.',
    'Hold a second, then lower slowly.',
  ],
  { ...hi, a: 'booty hip raise mini band' },
);
B(
  'band-clamshell',
  'Band clamshell',
  'outer hip and butt',
  'hips butt',
  'bed',
  'Loop band',
  lt,
  [
    'Lie on your side, knees bent, with a loop band above your knees.',
    'Keep your feet together and open your top knee.',
    'Don’t let your hips roll back.',
  ],
  { ...turn, reps: '12-15', a: 'glute medius mini band abductor clam' },
);
B(
  'band-side-lying-raise',
  'Band side-lying leg raise',
  'outer hip',
  'hips butt',
  'bed',
  'Loop band',
  lt,
  [
    'Lie on your side with a loop band around your lower legs.',
    'Lift your top leg straight up, toes forward.',
    'Keep your hips stacked.',
  ],
  { ...turn, reps: '10-15', a: 'glute medius mini band abductor abduction' },
);
B(
  'band-knees-out',
  'Seated band knees out',
  'outer hips',
  'hips butt',
  'seat',
  'Loop band,Chair',
  mid,
  [
    'Sit tall with a loop band above your knees.',
    'Press both knees apart and hold a second.',
    'Bring them back slowly.',
  ],
  { reps: '15-20', a: 'abduction abductor glute mini band desk office' },
);
B(
  'band-donkey-kick',
  'Band donkey kick',
  'butt',
  'butt',
  'floor',
  'Loop band',
  lt,
  [
    'Hands and knees, with a loop band above your knees.',
    'Push one heel toward the ceiling with the knee bent.',
    'Keep your back flat.',
  ],
  { ...turn, reps: '12-15', a: 'glute booty mini band kickback' },
);
B(
  'band-fire-hydrant',
  'Band fire hydrant',
  'outer hip and butt',
  'hips butt',
  'floor',
  'Loop band',
  lt,
  [
    'Hands and knees, with a loop band above your knees.',
    'Lift one bent knee out to the side.',
    'Don’t lean away from it.',
  ],
  { ...turn, reps: '12-15', a: 'glute medius mini band abductor' },
);
B(
  'band-calf-press',
  'Band calf press',
  'calves',
  'calves feet',
  'bed',
  '',
  mid,
  [
    'Sit with one leg straight and the band around the ball of that foot.',
    'Hold the handles and point your toes away.',
    'Come back slowly.',
  ],
  { ...turn, reps: '15-20', a: 'plantar flexion ankle gas pedal' },
);
B(
  'band-toe-lift',
  'Band toe lift',
  'front of the shin',
  'feet',
  'bed',
  'Door anchor',
  lt,
  [
    'Sit with one leg straight and the band around the top of your foot, anchored low in front.',
    'Pull your toes toward your shin.',
    'Lower them slowly.',
  ],
  { ...turn, reps: '12-15', a: 'dorsiflexion tibialis shins ankle splints' },
);
B(
  'band-ankle-out',
  'Band ankle turn-out',
  'outside of the shin and ankle',
  'feet',
  'bed',
  '',
  lt,
  [
    'Sit with your legs straight, band around both feet.',
    'Hold one foot still and turn the other out.',
    'Move only at the ankle.',
  ],
  { ...turn, reps: '12-15', a: 'eversion peroneal sprain ankle' },
);
B(
  'band-chest-press',
  'Band chest press',
  'chest and triceps',
  'chest arms',
  'stand',
  'Door anchor',
  'band that makes the last 2-3 reps hard',
  [
    'Anchor the band in a shut door at chest height and check it holds.',
    'Staggered stance, ribs down.',
    'Press forward without arching your back.',
  ],
  { pic: 'band-press', a: 'pec pecs push tricep' },
);
B(
  'band-chest-fly',
  'Band chest fly',
  'chest',
  'chest shoulders',
  'stand',
  'Door anchor',
  lt,
  [
    'Anchor the band at chest height and face away, arms wide.',
    'Bring your hands together with soft elbows.',
    'Open back up slowly.',
  ],
  { ...hi, a: 'pec pecs flye cable crossover' },
);
B(
  'band-push-up',
  'Band push-up',
  'chest, triceps and core',
  'chest arms core',
  'floor',
  '',
  lt,
  [
    'Run the band across your upper back and hold an end under each hand.',
    'Lower with your body in one straight line.',
    'Drop to your knees if your hips sag.',
  ],
  { reps: '6-12', a: 'pec pecs pushup press up tricep' },
);
B(
  'band-overhead-press',
  'Band overhead press',
  'shoulders and triceps',
  'shoulders arms',
  'stand',
  '',
  mid,
  [
    'Stand on the band and hold the handles at your shoulders.',
    'Press straight up.',
    'Squeeze your butt so your back doesn’t arch.',
  ],
  { a: 'delts deltoid military push tricep shoulder' },
);
B(
  'band-lateral-raise',
  'Band lateral raise',
  'sides of the shoulders',
  'shoulders',
  'stand',
  '',
  lt,
  [
    'Stand on the band with a handle at each side.',
    'Lift your arms out to shoulder height.',
    'Lower slowly. Don’t shrug.',
  ],
  { ...hi, a: 'delts deltoid side raise' },
);
B(
  'band-pull-apart',
  'Band pull-apart',
  'upper back and back of the shoulders',
  'upback shoulders',
  'stand',
  '',
  lt,
  [
    'Hold the band in front of you at chest height, arms straight.',
    'Pull it apart until it touches your chest.',
    'Squeeze your shoulder blades together.',
  ],
  { reps: '15-20', a: 'rear delt posture rhomboid' },
);
B(
  'band-face-pull',
  'Band face pull',
  'back of the shoulders and upper back',
  'shoulders upback',
  'stand',
  'Door anchor',
  mid,
  [
    'Anchor the band at face height or a little above.',
    'Pull toward your eyes with your elbows high and wide.',
    'Finish with your hands beside your ears.',
  ],
  { ...hi, a: 'rear delt posture rhomboid rotator cuff' },
);
B(
  'band-row',
  'Standing band row',
  'upper back and lats',
  'upback arms',
  'stand',
  'Door anchor',
  hv,
  [
    'Anchor the band at chest height and face the door.',
    'Pull your elbows back along your sides.',
    'Squeeze your shoulder blades, then let out slowly.',
  ],
  { a: 'lat pull rhomboid posture bicep' },
);
B(
  'band-seated-row',
  'Seated band row',
  'upper back and lats',
  'upback arms',
  'bed',
  '',
  mid,
  [
    'Sit with your legs out and the band around your feet.',
    'Sit tall and pull the handles to your waist.',
    'Don’t rock back.',
  ],
  { ...hi, a: 'lat pull rhomboid posture bicep' },
);
B(
  'band-lat-pulldown',
  'Band lat pulldown',
  'sides of the back',
  'upback arms',
  'stand',
  'Door anchor',
  hv,
  [
    'Anchor the band at the top of the door and lean forward a little.',
    'Pull your elbows down toward your back pockets.',
    'Let your arms go back up slowly.',
  ],
  { ...hi, a: 'lats lat pull down pull-up pullup' },
);
B(
  'band-straight-arm-pulldown',
  'Straight-arm pulldown',
  'sides of the back and abs',
  'upback core',
  'stand',
  'Door anchor',
  mid,
  [
    'Anchor the band up high and face it, arms straight out.',
    'Sweep your hands down to your thighs.',
    'Keep your elbows almost straight and your ribs down.',
  ],
  { ...hi, a: 'lats lat pull down' },
);
B(
  'band-reverse-fly',
  'Bent-over band fly',
  'back of the shoulders and upper back',
  'shoulders upback',
  'stand',
  '',
  lt,
  ['Stand on the band and hinge forward with a flat back.', 'Lift your arms out to the sides.', 'Lower slowly.'],
  { ...hi, a: 'rear delt reverse rhomboid posture' },
);
B(
  'band-external-rotation',
  'Band turn-out',
  'back of the shoulder',
  'shoulders',
  'stand',
  'Door anchor',
  lt,
  [
    'Anchor the band at elbow height with your working arm farther from the door.',
    'Pin your elbow to your side and turn your hand out.',
    'Go slowly. Keep your wrist straight.',
  ],
  { ...turn, reps: '12-15', a: 'external rotation rotator cuff' },
);
B(
  'band-internal-rotation',
  'Band turn-in',
  'front of the shoulder and chest',
  'shoulders chest',
  'stand',
  'Door anchor',
  lt,
  [
    'Anchor the band at elbow height with your working arm next to the door.',
    'Pin your elbow to your side and pull your hand across your belly.',
    'Come back slowly.',
  ],
  { ...turn, reps: '12-15', a: 'internal rotation rotator cuff' },
);
B(
  'band-curl',
  'Band curl',
  'biceps',
  'arms',
  'stand',
  '',
  mid,
  [
    'Stand on the band with your palms forward.',
    'Curl your hands to your shoulders.',
    'Keep your elbows by your sides and lower slowly.',
  ],
  { a: 'bicep front of arm' },
);
B(
  'band-pushdown',
  'Band triceps pushdown',
  'back of the upper arms',
  'arms',
  'stand',
  'Door anchor',
  mid,
  [
    'Anchor the band at the top of the door.',
    'Pin your elbows to your sides and push your hands down.',
    'Let your hands rise only to chest height.',
  ],
  { ...hi, a: 'tricep push down pressdown' },
);
B(
  'band-overhead-extension',
  'Band overhead extension',
  'back of the upper arms',
  'arms',
  'stand',
  '',
  lt,
  [
    'Stand on one end of the band and hold the other behind your head.',
    'Straighten your arm toward the ceiling.',
    'Keep your elbow close to your head.',
  ],
  { ...turn, reps: '10-15', a: 'tricep triceps' },
);
B(
  'pallof-press',
  'Pallof press',
  'abs and waist',
  'core',
  'stand',
  'Door anchor',
  mid,
  [
    'Anchor the band at chest height and stand side-on.',
    'Hold it at your chest, then press straight out.',
    'Don’t let it turn you. Pause, then bring it in.',
  ],
  { ...turn, reps: '10-12', a: 'anti-rotation anti rotation obliques stomach ab' },
);
B(
  'band-wood-chop',
  'Band wood chop',
  'waist and abs',
  'core shoulders',
  'stand',
  'Door anchor',
  mid,
  [
    'Anchor the band high and stand side-on.',
    'Pull it down and across to your far knee.',
    'Turn your hips and keep your arms long.',
  ],
  { ...turn, reps: '10-12', a: 'woodchop woodchopper obliques diagonal rotation stomach ab' },
);
B(
  'band-crunch',
  'Kneeling band crunch',
  'abs',
  'core',
  'floor',
  'Door anchor',
  mid,
  [
    'Anchor the band high, kneel facing it and hold it by your head.',
    'Curl your ribs toward your hips.',
    'Don’t sit back. Your belly does the work.',
  ],
  { ...hi, a: 'stomach ab cable' },
);
export default out;
