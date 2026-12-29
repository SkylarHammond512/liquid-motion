// The 100 stretches. Each line is: id, name, where you feel it, body parts, position, gear, tips, extras.
// The first body part is the main one. Extras can change the sets and times, and "a" adds words the search should know.
const out = [],
  S = (id, n, f, g, p, e, c, o = {}) =>
    out.push({ id, n, f, g: g.split(' '), t: 's', p, e: e ? e.split(',') : [], c, sets: 2, secs: 30, rest: 5, ...o });
const side = { sides: true },
  turn = { sides: true, bySide: true, switch: 10 };
const hold10 = { sets: 5, secs: 10, unit: 'rep' };
// ---- neck
S(
  'neck-tilts',
  'Neck tilts',
  'side of the neck',
  'neck',
  'seat',
  '',
  [
    'Sit tall with your shoulders relaxed.',
    'Let one ear drift toward the shoulder. Don’t pull with your hand.',
    'Come back up slowly.',
  ],
  { ...side, secs: 15, unit: 'rep', pic: 'neck-tilt', a: 'ear to shoulder lateral flexion upper trap traps stiff' },
);
S(
  'neck-turn',
  'Neck turns',
  'sides and back of the neck',
  'neck',
  'seat',
  '',
  [
    'Sit tall and keep your chin level.',
    'Turn to look over one shoulder until you feel a mild pull.',
    'Keep both shoulders facing forward.',
  ],
  { ...side, secs: 15, unit: 'rep', a: 'look over shoulder rotation stiff' },
);
S(
  'chin-tuck',
  'Chin tuck',
  'back of the neck',
  'neck',
  'seat',
  '',
  [
    'Look straight ahead.',
    'Slide your head straight back, like making a double chin.',
    'Don’t tip your head up or down.',
  ],
  { ...hold10, secs: 5, sets: 8, say: 'Tuck', a: 'posture forward head retraction tech' },
);
S(
  'chin-to-chest',
  'Chin to chest',
  'back of the neck and top of the back',
  'neck upback',
  'seat',
  '',
  [
    'Sit tall and let your shoulders drop.',
    'Lower your chin toward your chest.',
    'Let the weight of your head do the work.',
  ],
  { secs: 20, unit: 'rep', a: 'neck flexion look down' },
);
S(
  'nose-to-armpit',
  'Nose to armpit',
  'back and side of the neck',
  'neck upback',
  'seat',
  '',
  [
    'Turn your head halfway to one side, then look down toward that armpit.',
    'Rest a hand on the back of your head without pulling.',
    'Keep the other shoulder down.',
  ],
  { ...side, secs: 20, unit: 'rep', a: 'levator scapulae shoulder blade knot stiff' },
);
S(
  'front-neck',
  'Front of neck stretch',
  'front of the neck',
  'neck',
  'seat',
  '',
  [
    'Rest both hands just below your collarbone.',
    'Lift your chin up and slightly to one side.',
    'Keep your mouth closed. Stop if you feel dizzy.',
  ],
  { ...side, secs: 15, unit: 'rep', a: 'scalene scm look up throat' },
);
S(
  'shoulder-rolls',
  'Shoulder rolls',
  'tops of the shoulders and neck',
  'shoulders neck',
  'stand',
  '',
  [
    'Let your arms hang loose.',
    'Lift your shoulders up, roll them back, then drop them.',
    'Make the circles slow and big.',
  ],
  { reps: '10', secs: 30, rest: 10, say: 'Roll', a: 'traps tension warm up warmup' },
);
// ---- shoulders, chest, arms
S(
  'cross-body',
  'Cross-body shoulder stretch',
  'back of the shoulder',
  'shoulders',
  'stand',
  '',
  [
    'Bring one arm straight across your chest.',
    'Hold it above the elbow with your other hand and pull it in.',
    'Keep that shoulder down.',
  ],
  { ...side, a: 'crossover arm rear delt posterior deltoid across' },
);
S(
  'overhead-triceps',
  'Overhead triceps stretch',
  'back of the upper arm',
  'arms shoulders',
  'stand',
  '',
  [
    'Reach one hand down the middle of your upper back.',
    'Use the other hand to ease that elbow back.',
    'Keep your ribs down so your back doesn’t arch.',
  ],
  { ...side, a: 'tricep elbow behind head' },
);
S(
  'towel-behind-back',
  'Towel behind the back',
  'front of the shoulder',
  'shoulders',
  'stand',
  'Towel',
  [
    'Hold a towel behind you, one hand up high and one down low.',
    'Pull up gently with the top hand.',
    'Let the bottom hand slide up your back. Don’t lean.',
  ],
  { ...side, secs: 20, unit: 'rep', switch: 10, a: 'internal rotation strap rotator cuff scratch' },
);
S(
  'sleeper',
  'Sleeper stretch',
  'back of the shoulder',
  'shoulders',
  'bed',
  '',
  [
    'Lie on your side with the bottom arm straight out in front, elbow bent up.',
    'Use your top hand to ease that forearm down toward the bed.',
    'Push on the forearm, not the wrist. Keep it light.',
  ],
  { ...turn, a: 'rotator cuff internal rotation' },
);
S(
  'doorway-chest',
  'Doorway chest stretch',
  'chest and front of the shoulders',
  'chest shoulders',
  'stand',
  'Doorway',
  [
    'Put a forearm on each side of the door frame, elbows at shoulder height.',
    'Step one foot through until your chest opens.',
    'Keep your ribs down and your neck relaxed.',
  ],
  { a: 'pec pecs pectoral door frame posture' },
);
S(
  'wall-chest',
  'One-arm wall chest stretch',
  'chest and front of the shoulder',
  'chest shoulders',
  'stand',
  'Wall',
  [
    'Stand side-on to a wall with your palm on it, arm straight behind you.',
    'Turn your body slowly away from that hand.',
    'Stop if you feel it in the joint instead of the muscle.',
  ],
  { ...side, a: 'pec pecs pectoral' },
);
S(
  'hands-behind',
  'Hands clasped behind back',
  'chest and front of the shoulders',
  'chest shoulders',
  'stand',
  '',
  [
    'Clasp your hands behind your hips.',
    'Straighten your arms and draw your shoulder blades together.',
    'Lift your hands a little without leaning forward.',
  ],
  { secs: 20, unit: 'rep', a: 'pec pecs pectoral opener posture' },
);
S(
  'chest-opener',
  'Chest opener',
  'chest and between the shoulder blades',
  'chest upback',
  'seat',
  'Chair',
  ['Sit tall.', 'Squeeze your shoulder blades back and let your chest lift.', 'Keep your low back relaxed.'],
  { ...hold10, a: 'pec pecs scapular squeeze retraction posture' },
);
S(
  'overhead-reach',
  'Overhead reach',
  'shoulders and upper back',
  'shoulders upback',
  'seat',
  'Chair',
  ['Sit tall and clasp your hands.', 'Raise both arms as far as is comfortable.', 'Keep your ribs from flaring up.'],
  { ...hold10, a: 'arms up flexion lats' },
);
S(
  'wall-angels',
  'Wall angels',
  'shoulders and upper back',
  'shoulders upback',
  'stand',
  'Wall',
  [
    'Stand with your back and head against a wall, arms bent like a goalpost.',
    'Slide your arms up, then back down.',
    'Keep your low back from arching away from the wall.',
  ],
  { reps: '10', secs: 40, rest: 15, a: 'posture snow angel slides goalpost' },
);
S(
  'arm-circles',
  'Arm circles',
  'shoulders',
  'shoulders',
  'stand',
  '',
  [
    'Hold your arms straight out to the sides.',
    'Make small circles and let them grow.',
    'Do half going forward and half going back.',
  ],
  { reps: '20', secs: 40, rest: 10, say: 'Circle', a: 'warm up warmup dynamic' },
);
S(
  'pendulum',
  'Pendulum swing',
  'inside the shoulder',
  'shoulders',
  'stand',
  'Counter',
  [
    'Lean forward with one hand on a counter and let the other arm hang.',
    'Rock your body so the arm swings, then make small circles.',
    'Keep the hanging arm loose.',
  ],
  { ...side, reps: '10', secs: 30, say: 'Swing', a: 'codman rotator cuff frozen loosen' },
);
S(
  'towel-pass-over',
  'Towel pass-over',
  'chest and front of the shoulders',
  'shoulders chest',
  'stand',
  'Towel',
  [
    'Hold a towel wide in front of you with straight arms.',
    'Lift it overhead and back only as far as it moves smoothly.',
    'Take a wider grip if your elbows want to bend.',
  ],
  { reps: '8', secs: 40, rest: 10, a: 'pass through dislocates strap broomstick pec' },
);
S(
  'eagle-arms',
  'Eagle arms',
  'between the shoulder blades',
  'upback shoulders',
  'stand',
  '',
  [
    'Cross one elbow under the other in front of your chest.',
    'Wrap your forearms, or hold opposite shoulders if that’s too much.',
    'Lift your elbows until your upper back spreads.',
  ],
  { ...side, secs: 20, unit: 'rep', a: 'garudasana yoga rhomboid rear delt' },
);
S(
  'biceps-wall',
  'Biceps wall stretch',
  'front of the upper arm',
  'arms chest',
  'stand',
  'Wall',
  [
    'Put your palm on a wall behind you at hip to shoulder height, thumb up.',
    'Keep the elbow straight and turn your chest away.',
    'Ease off if your hand tingles.',
  ],
  { ...side, secs: 20, unit: 'rep', a: 'bicep' },
);
S(
  'wrist-finger',
  'Wrist and finger stretch',
  'forearm and fingers',
  'wrists arms',
  'seat',
  '',
  [
    'Hold one arm out.',
    'Use the other hand to ease the hand and fingers back, then down.',
    'Keep it light and don’t push the joint as far as it goes.',
  ],
  {
    sets: 1,
    secs: 20,
    unit: 'rep',
    per: 'each direction per hand',
    labels: ['Left hand, bend back', 'Left hand, bend down', 'Right hand, bend back', 'Right hand, bend down'],
    pic: 'wrist-stretch',
    a: 'typing forearms carpal extensor flexor hand hands',
  },
);
S(
  'prayer',
  'Prayer stretch',
  'inside of the wrists and forearms',
  'wrists arms',
  'seat',
  '',
  [
    'Press your palms together in front of your chest.',
    'Lower your hands toward your waist, palms still touching.',
    'Stop when your palms start to come apart.',
  ],
  { secs: 20, unit: 'rep', a: 'typing carpal flexor hand hands' },
);
S(
  'wrist-circles',
  'Wrist circles',
  'wrists',
  'wrists',
  'seat',
  '',
  [
    'Make loose fists with your elbows bent.',
    'Roll your wrists in slow circles.',
    'Do half one way and half the other.',
  ],
  { reps: '20', secs: 30, rest: 10, say: 'Circle', a: 'warm up typing hand hands' },
);
S(
  'finger-fan',
  'Finger fan',
  'fingers and palms',
  'wrists',
  'seat',
  '',
  [
    'Spread your fingers as wide as they go.',
    'Hold for a second, then make a gentle fist.',
    'Keep your wrists straight.',
  ],
  { reps: '10', secs: 30, rest: 10, a: 'hand hands grip open close typing gaming' },
);
S(
  'counter-wrist',
  'Counter wrist stretch',
  'inside of the forearms',
  'wrists arms',
  'stand',
  'Counter',
  [
    'Put your palms flat on a counter with your fingers pointing back at you.',
    'Lean back slowly with straight elbows.',
    'Keep the heels of your hands down.',
  ],
  { secs: 20, unit: 'rep', a: 'forearm flexor typing table hand hands' },
);
// ---- upper back and sides
S(
  'upper-back-reach',
  'Upper back reach',
  'between the shoulder blades',
  'upback shoulders',
  'stand',
  '',
  [
    'Clasp your hands and push them straight out in front of you.',
    'Round your upper back and let your head drop.',
    'Think about spreading your shoulder blades.',
  ],
  { secs: 20, unit: 'rep', a: 'rhomboid hug a tree knot' },
);
S(
  'counter-lat',
  'Counter lat stretch',
  'sides of the back and armpits',
  'upback shoulders',
  'stand',
  'Counter',
  [
    'Put your hands on a counter and walk back until your arms are straight.',
    'Push your hips back and let your chest sink.',
    'Keep a soft bend in your knees.',
  ],
  { a: 'lats latissimus puppy table wall' },
);
S(
  'childs-pose',
  'Child’s pose',
  'back and hips',
  'lowback upback hips',
  'floor',
  '',
  [
    'Kneel, then sit your hips back toward your heels.',
    'Reach your arms out in front and rest your forehead down.',
    'Put a pillow under your hips if they don’t reach.',
  ],
  { a: 'yoga lats spine resting balasana' },
);
S(
  'thread-needle',
  'Thread the needle',
  'upper back and back of the shoulder',
  'upback shoulders',
  'floor',
  '',
  [
    'Start on your hands and knees.',
    'Slide one arm under your chest until that shoulder rests on the floor.',
    'Keep your hips over your knees.',
  ],
  { ...turn, a: 'yoga rotation thoracic twist' },
);
S(
  'open-book',
  'Open book',
  'chest and mid back',
  'upback chest',
  'bed',
  '',
  [
    'Lie on your side with knees bent and arms straight out in front.',
    'Open your top arm up and over, following it with your eyes.',
    'Keep your knees stacked together.',
  ],
  { ...turn, reps: '8', secs: 40, a: 'thoracic rotation twist spine' },
);
S(
  'cat-cow',
  'Cat-cow',
  'whole back',
  'lowback upback',
  'floor',
  '',
  [
    'Start on your hands and knees.',
    'Round your back up toward the ceiling, then let your belly sink.',
    'Move slowly with your breath.',
  ],
  { reps: '10', secs: 45, rest: 10, say: 'Round', a: 'yoga spine arch' },
);
S(
  'seated-cat-cow',
  'Seated cat-cow',
  'whole back',
  'lowback upback',
  'seat',
  'Chair',
  [
    'Sit near the front of the chair with your hands on your knees.',
    'Round your back and tuck your chin, then lift your chest and look ahead.',
    'Let the movement start at your hips.',
  ],
  { reps: '10', secs: 45, rest: 10, say: 'Round', a: 'spine arch desk office' },
);
S(
  'seated-twist',
  'Seated twist',
  'mid back and waist',
  'upback lowback core',
  'seat',
  'Chair',
  [
    'Sit tall with both feet flat.',
    'Turn your chest to one side and hold the back of the chair.',
    'Grow taller as you breathe in. Don’t yank on the chair.',
  ],
  { ...side, secs: 20, unit: 'rep', a: 'spine rotation desk office thoracic' },
);
S(
  'wall-twist',
  'Wall twist',
  'mid back',
  'upback lowback',
  'stand',
  'Wall',
  [
    'Stand side-on to the wall, turn, and put both hands on it.',
    'Let your hips turn too.',
    'Push only lightly and come back slowly.',
  ],
  { ...side, sets: 5, secs: 10, a: 'spine rotation thoracic' },
);
S(
  'side-bend',
  'Standing side bend',
  'side of the ribs and waist',
  'core upback',
  'stand',
  '',
  [
    'Feet hip-width apart. Reach one arm overhead.',
    'Lean straight to the other side and slide your low hand down your leg.',
    'Don’t tip forward or twist.',
  ],
  { ...side, secs: 20, unit: 'rep', a: 'obliques lats intercostal lateral' },
);
S(
  'door-frame-side',
  'Door-frame side stretch',
  'side of the ribs and low back',
  'lowback core upback',
  'stand',
  'Doorway',
  [
    'Stand side-on and hold the frame with both hands near head height.',
    'Push your hips away from the frame.',
    'Let the frame handle your balance.',
  ],
  { ...side, pic: 'side-stretch', a: 'ql quadratus lats obliques waist' },
);
S(
  'chair-back-bend',
  'Chair upper-back bend',
  'upper back and chest',
  'upback chest',
  'seat',
  'Chair',
  [
    'Sit with your upper back against the top of a sturdy chair.',
    'Hold your head and lean back over the chair edge.',
    'Bend at your upper back, not your low back.',
  ],
  { ...hold10, a: 'thoracic extension posture desk office' },
);
S(
  'torso-twists',
  'Standing torso twists',
  'waist and mid back',
  'core upback',
  'stand',
  '',
  [
    'Stand with feet shoulder-width apart and arms loose.',
    'Turn side to side and let your arms swing.',
    'Lift the back heel as you turn so your knees don’t twist.',
  ],
  { reps: '20', secs: 40, rest: 10, a: 'warm up warmup dynamic rotation obliques' },
);
// ---- low back
S(
  'counter-slump',
  'Counter slump',
  'low back',
  'lowback',
  'stand',
  'Counter',
  [
    'Feet wide, knees soft, forearms on the counter.',
    'Tuck your tailbone, round your low back and let your head hang.',
    'Come up slowly.',
  ],
  { rest: 10, a: 'round flexion decompress' },
);
S(
  'wall-tuck',
  'Wall tuck',
  'low back and lower abs',
  'lowback core',
  'stand',
  'Wall',
  [
    'Back on the wall, feet about a foot out, knees bent.',
    'Press your low back flat into the wall.',
    'Keep breathing while you hold.',
  ],
  { rest: 10, say: 'Press', a: 'pelvic tilt flat' },
);
S(
  'standing-back-bend',
  'Standing back bend',
  'front of the hips and low back',
  'lowback hips',
  'stand',
  '',
  [
    'Put your hands on your low back, fingers down.',
    'Lean back slowly while you push your hips forward a little.',
    'Come back up after a second or two each time.',
  ],
  { reps: '10', secs: 40, rest: 10, a: 'extension mckenzie arch' },
);
S(
  'press-up-back',
  'Lying press-up (cobra)',
  'belly and low back',
  'lowback core',
  'floor',
  '',
  [
    'Lie on your stomach with your hands by your shoulders.',
    'Press your chest up and leave your hips down.',
    'Relax your back and butt as you rise.',
  ],
  { reps: '10', secs: 45, rest: 15, say: 'Press', a: 'mckenzie yoga extension prone abs stomach' },
);
S(
  'sphinx',
  'Sphinx',
  'belly and low back',
  'lowback core',
  'floor',
  '',
  [
    'Lie on your stomach and prop yourself on your forearms.',
    'Put your elbows under your shoulders.',
    'Let your hips and legs go heavy.',
  ],
  { a: 'yoga extension prone abs stomach' },
);
S(
  'knee-to-chest',
  'Knee to chest',
  'low back and butt',
  'lowback butt',
  'bed',
  '',
  [
    'Lie on your back and hug one knee toward your chest.',
    'Hold behind the thigh, not on the kneecap.',
    'Keep the other leg flat, or bend it if your back pulls.',
  ],
  { ...side, a: 'glute single' },
);
S(
  'knees-to-chest',
  'Both knees to chest',
  'low back',
  'lowback butt',
  'bed',
  '',
  [
    'Lie on your back and bring up one knee, then the other.',
    'Hold behind both thighs and pull them in.',
    'Keep your head down.',
  ],
  { a: 'double hug glute' },
);
S(
  'knee-rocks',
  'Knee rocks',
  'low back and waist',
  'lowback core',
  'bed',
  '',
  [
    'Lie on your back with knees bent and feet flat.',
    'Let both knees roll slowly to one side, then the other.',
    'Keep your shoulders down.',
  ],
  {
    reps: '10',
    per: 'each way',
    secs: 45,
    rest: 10,
    say: 'Rock',
    a: 'lower trunk rotation windshield wipers side to side',
  },
);
S(
  'lying-twist',
  'Lying spinal twist',
  'low back, outer hip and chest',
  'lowback butt chest',
  'bed',
  '',
  [
    'Lie on your back and pull one knee across your body.',
    'Stretch the opposite arm out to the side.',
    'Let the knee hang. It doesn’t have to touch down.',
  ],
  { ...turn, a: 'supine rotation yoga glute' },
);
S(
  'pelvic-tilt',
  'Pelvic tilt',
  'low back and lower abs',
  'lowback core',
  'bed',
  '',
  [
    'Lie on your back with knees bent.',
    'Flatten your low back into the bed, then let go.',
    'Keep breathing and leave your butt down.',
  ],
  { ...hold10, secs: 5, sets: 10, say: 'Press', a: 'abs stomach' },
);
S(
  'chair-fold',
  'Chair forward fold',
  'low back',
  'lowback upback',
  'seat',
  'Chair',
  [
    'Sit with your feet flat and wide.',
    'Fold forward and let your arms and head hang between your knees.',
    'Put your hands on your knees to come up slowly.',
  ],
  { a: 'rag doll flexion desk office' },
);
S(
  'toe-touch',
  'Standing toe touch',
  'back of the thighs and low back',
  'hams lowback',
  'stand',
  '',
  [
    'Stand with your feet hip-width apart and your knees soft.',
    'Fold at the hips and let your head and arms hang.',
    'Bend your knees and roll up slowly.',
  ],
  { a: 'forward fold rag doll hamstring' },
);
S(
  'happy-baby',
  'Happy baby',
  'inner thighs, hips and low back',
  'hips inner lowback',
  'bed',
  '',
  [
    'Lie on your back and bring your knees toward your armpits.',
    'Hold the outsides of your feet, or behind your thighs.',
    'Keep your tailbone heavy.',
  ],
  { a: 'yoga groin' },
);
// ---- hips and glutes
S(
  'standing-figure-4',
  'Standing figure 4',
  'butt and outer hip',
  'butt hips',
  'stand',
  'Counter',
  [
    'Hold the counter and cross one ankle just above the other knee.',
    'Sit your hips back a few inches and stay fairly upright.',
    'Press the crossed knee down gently to go deeper.',
  ],
  { ...side, pic: 'figure4', a: 'glute piriformis sciatica' },
);
S(
  'seated-figure-4',
  'Seated figure 4',
  'butt and outer hip',
  'butt hips',
  'seat',
  'Chair',
  [
    'Sit tall and rest one ankle on the other knee.',
    'Tip forward from your hips with a flat back.',
    'Let the top knee drop on its own.',
  ],
  { ...side, a: 'glute piriformis sciatica desk office' },
);
S(
  'lying-figure-4',
  'Lying figure 4',
  'butt and outer hip',
  'butt hips',
  'bed',
  '',
  [
    'Lie on your back and cross one ankle over the other knee.',
    'Pull the bottom thigh toward you.',
    'Keep your tailbone down.',
  ],
  { ...turn, a: 'glute piriformis sciatica supine pigeon' },
);
S(
  'knee-to-shoulder',
  'Knee to opposite shoulder',
  'deep in the butt',
  'butt hips',
  'bed',
  '',
  [
    'Lie on your back and hold one knee with both hands.',
    'Pull it toward the opposite shoulder.',
    'Keep both hips down.',
  ],
  { ...turn, a: 'glute piriformis sciatica across' },
);
S(
  'pigeon',
  'Pigeon pose',
  'butt and outer hip',
  'butt hips',
  'floor',
  '',
  [
    'From hands and knees, bring one knee forward and angle the shin across.',
    'Slide the other leg straight back.',
    'Keep your hips level. A pillow under the front hip helps.',
  ],
  { ...turn, a: 'yoga glute piriformis' },
);
S(
  'bed-pigeon',
  'Bed pigeon',
  'butt and outer hip',
  'butt hips',
  'stand',
  'Bed',
  [
    'Stand facing the bed and lay one bent leg across the edge.',
    'Stand on the other leg and lean your chest forward.',
    'Keep your back flat and hold yourself up with your hands.',
  ],
  { ...turn, a: 'elevated table glute piriformis' },
);
S(
  'hip-flexor-lunge',
  'Hip flexor lunge',
  'front of the back leg’s hip',
  'hips quads',
  'stand',
  'Step,Wall',
  [
    'Front foot on the step, hand on a wall or counter.',
    'Tuck your tailbone and squeeze your butt on the back-leg side.',
    'Shift forward without leaning back.',
  ],
  { ...side, pic: 'hip-lunge', a: 'psoas' },
);
S(
  'kneeling-hip-flexor',
  'Kneeling hip flexor stretch',
  'front of the back leg’s hip',
  'hips quads',
  'floor',
  '',
  [
    'Kneel on one knee with the other foot flat in front.',
    'Tuck your tailbone and shift forward an inch or two.',
    'Pad your knee with a pillow.',
  ],
  { ...turn, a: 'psoas half kneeling lunge' },
);
S(
  'worlds-greatest',
  'World’s greatest stretch',
  'hips, hamstrings and mid back',
  'hips hams upback',
  'floor',
  '',
  [
    'Step into a long lunge with both hands on the floor inside your front foot.',
    'Turn and reach one arm up to the ceiling.',
    'Keep your back leg long.',
  ],
  { ...turn, reps: '5', secs: 40, a: 'lunge twist spiderman warm up warmup dynamic rotation' },
);
S(
  'couch',
  'Couch stretch',
  'front of the thigh and hip',
  'quads hips',
  'floor',
  'Wall',
  [
    'Kneel with one shin up against a wall and the other foot in front.',
    'Squeeze your butt and slowly bring your chest up.',
    'Pad your knee. This one is strong.',
  ],
  { ...turn, a: 'quad psoas rear foot' },
);
S(
  'bed-edge-hip',
  'Edge-of-bed hip stretch',
  'front of the hip',
  'hips quads',
  'bed',
  'Bed',
  [
    'Lie on your back with your butt near the edge of the bed.',
    'Hug one knee and let the other leg hang off.',
    'Keep your low back flat.',
  ],
  { ...turn, a: 'thomas psoas flexor hanging' },
);
S(
  'butterfly',
  'Butterfly stretch',
  'inner thighs',
  'inner hips',
  'bed',
  '',
  [
    'Sit with the soles of your feet together and your knees out.',
    'Sit tall and lean forward from your hips.',
    'Don’t bounce your knees.',
  ],
  { a: 'groin adductor yoga' },
);
S(
  'frog',
  'Frog stretch',
  'inner thighs',
  'inner hips',
  'floor',
  '',
  [
    'On hands and knees, slide your knees out wide.',
    'Turn your feet out and sit your hips back slowly.',
    'Rest on your forearms and pad your knees.',
  ],
  { a: 'groin adductor yoga' },
);
S(
  'side-lunge-stretch',
  'Side lunge stretch',
  'inner thigh of the straight leg',
  'inner',
  'stand',
  '',
  [
    'Stand with your feet wide.',
    'Bend one knee and sit back, keeping the other leg straight.',
    'Keep both feet flat and toes forward.',
  ],
  { ...side, a: 'groin adductor lateral' },
);
S(
  'straddle',
  'Seated straddle',
  'inner thighs and hamstrings',
  'inner hams',
  'bed',
  '',
  [
    'Sit with your legs out wide and toes up.',
    'Walk your hands forward with a flat back.',
    'Sit on a pillow if your back rounds.',
  ],
  { a: 'groin adductor splits wide leg' },
);
S(
  'wide-leg-fold',
  'Wide-leg forward fold',
  'hamstrings and inner thighs',
  'hams inner',
  'stand',
  '',
  [
    'Stand with your feet wide and toes forward.',
    'Fold at your hips with a flat back.',
    'Rest your hands on the floor, a step or your shins.',
  ],
  { a: 'groin adductor hamstring yoga' },
);
S(
  'adductor-rock',
  'Kneeling inner thigh rock',
  'inner thigh of the straight leg',
  'inner hips',
  'floor',
  '',
  [
    'On hands and knees, put one leg straight out to the side, foot flat.',
    'Rock your hips back toward your heel, then forward.',
    'Keep your back flat.',
  ],
  { ...turn, reps: '10', secs: 40, say: 'Rock', a: 'groin adductor' },
);
S(
  'deep-squat',
  'Deep squat hold',
  'hips, inner thighs and ankles',
  'hips inner feet lowback',
  'stand',
  'Counter',
  [
    'Hold a counter or door frame and sink into a deep squat.',
    'Keep your heels down and press your knees out.',
    'Go only as low as your heels stay flat.',
  ],
  { a: 'garland malasana yoga groin sit' },
);
S(
  'ninety-ninety',
  '90/90 hip stretch',
  'butt and outer hip',
  'butt hips',
  'floor',
  '',
  [
    'Sit with one leg bent in front and one bent behind, both at right angles.',
    'Sit tall, then lean over your front shin.',
    'Lean on your hands if you tip over.',
  ],
  { ...turn, a: 'ninety glute rotation shinbox' },
);
S(
  'hip-circles',
  'Standing hip circles',
  'around the hips',
  'hips lowback',
  'stand',
  '',
  ['Hands on hips, feet shoulder-width apart.', 'Draw slow, wide circles with your hips.', 'Do half each way.'],
  { reps: '20', secs: 40, rest: 10, say: 'Circle', a: 'warm up warmup dynamic hula' },
);
S(
  'standing-it-band',
  'Standing outer hip stretch',
  'outer hip and thigh',
  'hips',
  'stand',
  'Wall',
  [
    'Stand side-on to a wall and cross the leg nearest it behind the other.',
    'Lean that hip toward the wall.',
    'Don’t bend forward or twist.',
  ],
  { ...side, a: 'it band itb iliotibial tfl' },
);
S(
  'lying-it-band',
  'Lying outer thigh stretch',
  'outer thigh and hip',
  'hips hams',
  'bed',
  'Towel',
  [
    'Lie on your back with a towel looped around one foot.',
    'Raise that leg, then let it cross over your body.',
    'Keep both shoulders down.',
  ],
  { ...turn, a: 'it band itb iliotibial strap tfl' },
);
S(
  'knee-hug',
  'Standing knee hug',
  'butt and low back',
  'butt lowback',
  'stand',
  'Wall',
  ['Stand tall next to a wall for balance.', 'Hug one knee up toward your chest.', 'Stay tall. Don’t lean back.'],
  { ...side, secs: 15, unit: 'rep', a: 'glute warm up warmup' },
);
S(
  'leg-swings',
  'Front-to-back leg swings',
  'hamstrings and front of the hips',
  'hips hams',
  'stand',
  'Wall',
  [
    'Stand side-on to a wall and hold it for balance.',
    'Swing the outside leg forward and back.',
    'Stay tall and let the swings grow slowly.',
  ],
  { ...side, reps: '15', secs: 30, say: 'Swing', a: 'warm up warmup dynamic' },
);
S(
  'side-leg-swings',
  'Side-to-side leg swings',
  'inner and outer thighs',
  'inner hips',
  'stand',
  'Wall',
  [
    'Face a wall with both hands on it.',
    'Swing one leg across your body and out to the side.',
    'Keep your hips facing the wall.',
  ],
  { ...side, reps: '15', secs: 30, say: 'Swing', a: 'warm up warmup dynamic groin adductor' },
);
// ---- quads
S(
  'standing-quad',
  'Standing quad stretch',
  'front of the thigh',
  'quads',
  'stand',
  'Wall',
  [
    'Hold a wall and pull one heel toward your butt.',
    'Keep your knees side by side.',
    'Tuck your tailbone instead of arching your back.',
  ],
  { ...side, a: 'quadriceps knee flamingo' },
);
S(
  'side-lying-quad',
  'Side-lying quad stretch',
  'front of the thigh',
  'quads hips',
  'bed',
  '',
  [
    'Lie on your side and hold your top ankle.',
    'Pull your heel toward your butt.',
    'Keep your knees stacked and your hips still.',
  ],
  { ...turn, a: 'quadriceps' },
);
S(
  'towel-quad',
  'Face-down towel quad stretch',
  'front of the thigh',
  'quads',
  'bed',
  'Towel',
  [
    'Lie on your stomach with a towel looped around one ankle.',
    'Pull your heel toward your butt.',
    'Press your hips down into the bed.',
  ],
  { ...turn, a: 'quadriceps prone strap' },
);
// ---- hamstrings
S(
  'step-hamstring',
  'Hamstring stretch on a step',
  'back of the raised thigh',
  'hams',
  'stand',
  'Step',
  [
    'Heel on the step, toes pulled up, knee slightly soft.',
    'Stand tall and push your hips back just until you feel it.',
    'Use a step that can’t roll.',
  ],
  { ...side, pic: 'hamstring', a: 'standing heel' },
);
S(
  'towel-hamstring',
  'Towel hamstring stretch',
  'back of the raised thigh',
  'hams',
  'bed',
  'Towel',
  [
    'Lie down and loop a towel around one foot.',
    'Raise the leg with the knee slightly soft.',
    'Stop at a pull in the muscle, not behind the knee.',
  ],
  { ...turn, a: 'supine strap lying' },
);
S(
  'chair-hamstring',
  'Seated hamstring stretch',
  'back of the straight leg’s thigh',
  'hams',
  'seat',
  'Chair',
  [
    'Sit near the front of the chair with one leg straight, heel down.',
    'Tip forward from your hips with a flat back.',
    'Keep your toes up.',
  ],
  { ...side, a: 'desk office' },
);
S(
  'seated-toe-reach',
  'Seated toe reach',
  'hamstrings and low back',
  'hams lowback',
  'bed',
  '',
  [
    'Sit with both legs straight out.',
    'Reach toward your toes from your hips.',
    'Bend your knees a little if your back rounds hard.',
  ],
  { a: 'forward fold sit and reach yoga' },
);
S(
  'one-leg-reach',
  'One-leg toe reach',
  'back of the straight leg’s thigh',
  'hams',
  'bed',
  '',
  [
    'Sit with one leg straight and the other foot against its inner thigh.',
    'Reach toward your straight foot from your hips.',
    'Keep your toes up.',
  ],
  { ...turn, a: 'hurdler head to knee yoga' },
);
S(
  'knee-straighten',
  'Lying knee straightener',
  'back of the thigh',
  'hams',
  'bed',
  '',
  [
    'Lie on your back and hold behind one thigh, knee over your hip.',
    'Slowly straighten that knee until it pulls.',
    'Keep your foot relaxed.',
  ],
  { ...turn, a: '90/90 active' },
);
S(
  'toe-scoops',
  'Hamstring scoops',
  'back of the thighs',
  'hams calves',
  'stand',
  '',
  [
    'Step one heel forward with toes up and that leg straight.',
    'Sit back and scoop your hands down past your foot.',
    'Stand up and switch legs each time.',
  ],
  { reps: '10', per: 'per leg', secs: 45, rest: 10, say: 'Scoop', a: 'sweep warm up warmup dynamic' },
);
S(
  'down-dog',
  'Downward dog',
  'hamstrings, calves and shoulders',
  'hams calves shoulders',
  'floor',
  '',
  [
    'From hands and knees, lift your hips up and back.',
    'Push the floor away and lengthen your back.',
    'Bend your knees if your back rounds. Heels don’t have to touch.',
  ],
  { a: 'yoga downward facing' },
);
S(
  'legs-up-wall',
  'Legs up the wall',
  'hamstrings and calves',
  'hams calves',
  'floor',
  'Wall',
  [
    'Lie on your back with your butt near a wall.',
    'Rest your legs straight up on the wall.',
    'Scoot back if your knees won’t straighten.',
  ],
  { sets: 1, secs: 120, a: 'yoga relax rest swelling' },
);
// ---- calves, shins, feet
S(
  'calf',
  'Calf stretch',
  'calf of the back leg',
  'calves',
  'stand',
  'Wall',
  [
    'Hands on the wall, one foot back.',
    'Keep the back heel down and toes pointing at the wall.',
    'Lean in until it pulls.',
  ],
  { ...side, a: 'gastrocnemius heel cord achilles runner' },
);
S(
  'bent-knee-calf',
  'Bent-knee calf stretch',
  'low calf and heel cord',
  'calves feet',
  'stand',
  'Wall',
  [
    'Stand like a calf stretch, back foot a little closer.',
    'Bend both knees and keep the back heel down.',
    'Sink straight down.',
  ],
  { ...side, a: 'soleus achilles' },
);
S(
  'step-heel-drop',
  'Heel drop on a step',
  'calf',
  'calves feet',
  'stand',
  'Step,Wall',
  [
    'Stand with the ball of one foot on the edge of a step.',
    'Hold something steady and let that heel sink.',
    'Keep the knee straight.',
  ],
  { ...side, a: 'gastrocnemius achilles stair' },
);
S(
  'towel-calf',
  'Towel calf stretch',
  'calf',
  'calves feet',
  'bed',
  'Towel',
  [
    'Sit with your legs out and a towel around the ball of one foot.',
    'Pull your toes toward you.',
    'Keep your knee straight and sit tall.',
  ],
  { ...turn, a: 'achilles plantar strap ankle' },
);
S(
  'toes-up-wall',
  'Toes up the wall',
  'calf and bottom of the foot',
  'calves feet',
  'stand',
  'Wall',
  [
    'Put your heel on the floor and your toes up on the wall.',
    'Keep that knee straight and lean your hips in.',
    'Hold the wall with both hands.',
  ],
  { ...side, a: 'achilles plantar fascia' },
);
S(
  'ankle-circles',
  'Ankle circles',
  'ankle',
  'feet',
  'bed',
  '',
  [
    'Draw slow circles with one foot, 10 one way, then 10 the other.',
    'Move only at the ankle.',
    'Keep the circles controlled.',
  ],
  {
    sets: 1,
    secs: 25,
    reps: '10',
    unit: 'rep',
    per: 'each way per ankle',
    labels: ['Left ankle, one way', 'Left ankle, other way', 'Right ankle, one way', 'Right ankle, other way'],
    say: 'Circle',
    a: 'foot rolls',
  },
);
S(
  'ankle-rock',
  'Knee-to-wall ankle rock',
  'front of the ankle and low calf',
  'feet calves',
  'stand',
  'Wall',
  [
    'Stand facing a wall with one foot a few inches back.',
    'Drive that knee over your toes toward the wall, then back.',
    'Keep the heel down.',
  ],
  { ...side, reps: '10', secs: 30, say: 'Rock', a: 'dorsiflexion mobility squat' },
);
S(
  'standing-shin',
  'Standing shin stretch',
  'front of the shin and ankle',
  'feet',
  'stand',
  'Wall',
  [
    'Hold a wall and set the top of one foot on the floor behind you.',
    'Bend both knees a little and press the front of the ankle down.',
    'Keep most of your weight on the other leg.',
  ],
  { ...side, a: 'shins tibialis splints toe drag' },
);
S(
  'sit-on-heels',
  'Sit on your heels',
  'front of the shins and ankles',
  'feet quads',
  'floor',
  '',
  [
    'Kneel with the tops of your feet flat on the floor.',
    'Sit back slowly onto your heels.',
    'Put a pillow between your heels and butt if it’s too much.',
  ],
  { a: 'shins hero yoga kneeling tibialis splints' },
);
S(
  'toe-pull',
  'Toe pull',
  'bottom of the foot',
  'feet',
  'seat',
  'Chair',
  [
    'Sit and cross one ankle over the other knee.',
    'Pull your toes back toward your shin.',
    'You should feel it along your arch.',
  ],
  { ...side, secs: 15, unit: 'rep', a: 'plantar fascia fasciitis arch heel big toe' },
);
export default out;
