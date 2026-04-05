// Equipment & Weakness Improvement Programs
// Maps assessment-identified weaknesses to targeted exercise programs with equipment recommendations.

export const equipment = [
  {
    id: 'band_light',
    name: 'Light Resistance Band',
    category: 'band',
    description: 'Thin, low-resistance band ideal for warm-ups, shoulder rehab, and mobility drills.',
    priceRange: '$8-15',
    priority: 'essential',
    purchaseReason: 'Used in nearly every shoulder and hip mobility drill. Extremely versatile and portable.'
  },
  {
    id: 'band_medium',
    name: 'Medium Resistance Band',
    category: 'band',
    description: 'Moderate resistance loop band for assisted stretching, hip activation, and progressive loading.',
    priceRange: '$10-18',
    priority: 'essential',
    purchaseReason: 'Provides enough resistance for hip strengthening and assisted stretching like banded distractions.'
  },
  {
    id: 'band_heavy',
    name: 'Heavy Resistance Band',
    category: 'band',
    description: 'Thick, high-resistance band for heavy banded distractions, pull-up assistance, and loaded stretching.',
    priceRange: '$15-25',
    priority: 'recommended',
    purchaseReason: 'Needed for joint distraction techniques and heavier hip/ankle mobilization work.'
  },
  {
    id: 'foam_roller',
    name: 'Foam Roller',
    category: 'roller',
    description: 'High-density foam roller (18-36 inch) for myofascial release and thoracic spine mobilization.',
    priceRange: '$15-30',
    priority: 'essential',
    purchaseReason: 'Critical for thoracic extension work, IT band release, and general soft tissue prep before stretching.'
  },
  {
    id: 'lacrosse_ball',
    name: 'Lacrosse Ball',
    category: 'ball',
    description: 'Dense rubber ball for targeted trigger point release and deep tissue work in small areas.',
    priceRange: '$5-10',
    priority: 'essential',
    purchaseReason: 'Reaches areas the foam roller cannot — hip flexors, glutes, rotator cuff, and plantar fascia.'
  },
  {
    id: 'yoga_block',
    name: 'Yoga Blocks (Pair)',
    category: 'block',
    description: 'Firm EVA foam or cork blocks for support, alignment, and progressive stretching depth.',
    priceRange: '$10-20',
    priority: 'recommended',
    purchaseReason: 'Essential for making stretches accessible and for supported thoracic extension drills.'
  },
  {
    id: 'yoga_strap',
    name: 'Yoga Strap',
    category: 'strap',
    description: 'Adjustable nylon or cotton strap (6-10 feet) for assisted stretching when flexibility is limited.',
    priceRange: '$8-15',
    priority: 'recommended',
    purchaseReason: 'Allows you to achieve stretches that are otherwise out of reach, particularly hamstrings and shoulders.'
  },
  {
    id: 'pvc_pipe',
    name: 'PVC Pipe / Dowel',
    category: 'other',
    description: 'Lightweight stick (4-5 feet) used for shoulder pass-throughs, overhead mobility, and movement assessment.',
    priceRange: '$5-10',
    priority: 'recommended',
    purchaseReason: 'Inexpensive tool for shoulder dislocates and overhead pressing mobility work.'
  },
  {
    id: 'kettlebell',
    name: 'Kettlebell (Light-Medium)',
    category: 'kettlebell',
    description: 'Kettlebell (8-16 kg) for goblet squats, loaded mobility drills, and hip strengthening.',
    priceRange: '$25-60',
    priority: 'nice_to_have',
    purchaseReason: 'Goblet squats with a kettlebell are one of the best ways to improve squat depth under load.'
  }
];

export const improvementPrograms = [
  // === HIP FLEXOR TIGHTNESS ===
  {
    weaknessId: 'hip_flexor_tightness',
    exercises: [
      {
        name: 'Half-Kneeling Hip Flexor Stretch',
        description: 'Kneel on one knee, tuck your pelvis under (posterior pelvic tilt), and gently shift forward until you feel a deep stretch in the back hip flexor. Keep your torso tall.',
        sets: 3,
        reps: '30-45s hold each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can hold 45s with pelvis fully tucked and no low back arch',
        videoSearchTerm: 'half kneeling hip flexor stretch posterior pelvic tilt'
      },
      {
        name: 'Couch Stretch',
        description: 'Place your rear foot against a wall or couch behind you, front foot in a lunge position. Drive hips forward to intensely stretch the hip flexor and quad.',
        sets: 2,
        reps: '45-60s hold each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can maintain upright torso with rear knee against the wall for 60s',
        videoSearchTerm: 'couch stretch hip flexor mobility'
      },
      {
        name: 'Banded Hip Flexor Mobilization',
        description: 'Loop a heavy band around the front of your hip crease and step away to create tension. Perform a half-kneeling hip flexor stretch with the band pulling the femur back into the socket.',
        sets: 2,
        reps: '30-40s hold each side',
        equipment: ['band_heavy'],
        noEquipmentAlternative: 'Perform the half-kneeling stretch without the band, focusing on the posterior pelvic tilt.',
        progressionCriteria: 'Can use a heavier band without compensation',
        videoSearchTerm: 'banded hip flexor distraction mobilization'
      },
      {
        name: 'Psoas Release with Lacrosse Ball',
        description: 'Lie face down and place a lacrosse ball just inside your hip bone on the soft tissue. Relax your body weight onto the ball. Slowly extend the same-side leg behind you.',
        sets: 2,
        reps: '60-90s each side',
        equipment: ['lacrosse_ball'],
        noEquipmentAlternative: 'Use a tennis ball (softer) or perform prone hip extensions without the ball.',
        progressionCriteria: 'Can tolerate full body weight on the ball without excessive discomfort',
        videoSearchTerm: 'psoas release lacrosse ball technique'
      }
    ],
    frequencyPerWeek: 5,
    expectedImprovementWeeks: 4
  },

  // === HAMSTRING TIGHTNESS ===
  {
    weaknessId: 'hamstring_tightness',
    exercises: [
      {
        name: 'Supine Hamstring Stretch with Strap',
        description: 'Lie on your back, loop a strap around one foot, and gently pull the leg toward you while keeping the knee straight. The strap allows you to relax into the stretch.',
        sets: 3,
        reps: '30-45s hold each side',
        equipment: ['yoga_strap'],
        noEquipmentAlternative: 'Use a towel or belt around the foot, or perform a standing hamstring stretch with foot on a low surface.',
        progressionCriteria: 'Leg reaches 80°+ with knee fully straight',
        videoSearchTerm: 'supine hamstring stretch with strap yoga'
      },
      {
        name: 'Romanian Deadlift (Bodyweight or Light)',
        description: 'Stand on one leg, hinge forward at the hips while extending the other leg behind you. Keep your back flat and feel the stretch in the standing leg hamstring.',
        sets: 3,
        reps: '8-10 each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can hinge to torso-parallel with a flat back on each leg',
        videoSearchTerm: 'single leg romanian deadlift bodyweight'
      },
      {
        name: 'Contract-Relax Hamstring PNF',
        description: 'Lie on your back with one leg raised. Push the raised leg against your hands or a strap for 5 seconds (isometric contraction), then relax and pull the leg further into the stretch.',
        sets: 3,
        reps: '4-5 contract-relax cycles each side',
        equipment: ['yoga_strap'],
        noEquipmentAlternative: 'Use a towel or have a partner provide resistance against your leg.',
        progressionCriteria: 'Gain 5-10° additional range per session',
        videoSearchTerm: 'PNF hamstring stretch contract relax technique'
      },
      {
        name: 'Foam Roller Hamstring Release',
        description: 'Sit on the floor with a foam roller under your thigh. Roll slowly from just above the knee to just below the sit bone, pausing on tender spots for 20-30s.',
        sets: 2,
        reps: '60-90s each side',
        equipment: ['foam_roller'],
        noEquipmentAlternative: 'Use a rolling pin, water bottle, or perform self-massage with your hands.',
        progressionCriteria: 'Tender spots reduce in sensitivity over 2-3 weeks',
        videoSearchTerm: 'foam roller hamstring release technique'
      }
    ],
    frequencyPerWeek: 5,
    expectedImprovementWeeks: 6
  },

  // === POOR ANKLE DORSIFLEXION ===
  {
    weaknessId: 'poor_ankle_dorsiflexion',
    exercises: [
      {
        name: 'Wall Ankle Mobilization',
        description: 'In a half-kneeling position facing a wall, drive your front knee forward over your toes as far as possible while keeping your heel flat. This is the same movement as the assessment — now used as a drill.',
        sets: 3,
        reps: '15-20 reps each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Knee moves 4+ inches past the toes with heel flat',
        videoSearchTerm: 'wall ankle dorsiflexion mobilization knee to wall'
      },
      {
        name: 'Banded Ankle Distraction',
        description: 'Loop a heavy band low around the front of your ankle, step away to create posterior tension, and perform knee-to-wall mobilizations. The band pulls the talus back, improving joint mechanics.',
        sets: 3,
        reps: '15-20 reps each side',
        equipment: ['band_heavy'],
        noEquipmentAlternative: 'Perform regular wall mobilizations without the band.',
        progressionCriteria: 'Noticeable increase in dorsiflexion range with the band vs. without',
        videoSearchTerm: 'banded ankle distraction mobilization'
      },
      {
        name: 'Calf Foam Rolling',
        description: 'Sit on the floor with a foam roller under your calf. Roll from Achilles up to just below the knee, pausing on tight spots. Cross the other leg on top for more pressure.',
        sets: 2,
        reps: '60-90s each side',
        equipment: ['foam_roller'],
        noEquipmentAlternative: 'Use a lacrosse ball or rolling pin on the calf.',
        progressionCriteria: 'Reduced calf tenderness and improved dorsiflexion post-rolling',
        videoSearchTerm: 'foam roller calf myofascial release'
      },
      {
        name: 'Eccentric Calf Drops',
        description: 'Stand on the edge of a step on one foot. Slowly lower your heel below the step level over 3-5 seconds, then use both feet to rise back up. Builds eccentric calf strength and ankle ROM.',
        sets: 3,
        reps: '12-15 each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can perform the full range with good control and no pain',
        videoSearchTerm: 'eccentric calf drops step ankle mobility'
      }
    ],
    frequencyPerWeek: 5,
    expectedImprovementWeeks: 6
  },

  // === SHOULDER IMPINGEMENT ===
  {
    weaknessId: 'shoulder_impingement',
    exercises: [
      {
        name: 'Band Pull-Aparts',
        description: 'Hold a light band at shoulder height with arms extended. Pull the band apart by squeezing your shoulder blades together until the band touches your chest.',
        sets: 3,
        reps: '15-20',
        equipment: ['band_light'],
        noEquipmentAlternative: 'Perform prone Y-T-W raises lying face down on the floor.',
        progressionCriteria: 'Can complete 20 reps with control and no shoulder pain',
        videoSearchTerm: 'band pull aparts shoulder rehab'
      },
      {
        name: 'External Rotation with Band',
        description: 'Stand with elbow at your side bent to 90°. Hold a light band attached to a fixed point. Rotate your forearm outward against the resistance, keeping elbow pinned to your side.',
        sets: 3,
        reps: '12-15 each side',
        equipment: ['band_light'],
        noEquipmentAlternative: 'Perform side-lying external rotation with a light water bottle.',
        progressionCriteria: 'Can perform 15 reps with medium band with no pain',
        videoSearchTerm: 'banded external rotation shoulder rehab'
      },
      {
        name: 'Pec Minor Release with Lacrosse Ball',
        description: 'Stand facing a wall with a lacrosse ball between your chest (just below your collarbone near the shoulder) and the wall. Apply gentle pressure and move your arm slowly.',
        sets: 2,
        reps: '60-90s each side',
        equipment: ['lacrosse_ball'],
        noEquipmentAlternative: 'Perform a doorway pec stretch instead.',
        progressionCriteria: 'Reduced tenderness and improved overhead reach post-release',
        videoSearchTerm: 'pec minor lacrosse ball release'
      },
      {
        name: 'Wall Slides',
        description: 'Stand with your back against a wall, arms in a "W" position with elbows and wrists touching the wall. Slowly slide arms up into a "Y" position while maintaining wall contact.',
        sets: 3,
        reps: '10-12',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can maintain full wall contact through the entire range of motion',
        videoSearchTerm: 'wall slides scapular exercise'
      }
    ],
    frequencyPerWeek: 4,
    expectedImprovementWeeks: 6
  },

  // === THORACIC STIFFNESS ===
  {
    weaknessId: 'thoracic_stiffness',
    exercises: [
      {
        name: 'Foam Roller Thoracic Extension',
        description: 'Place a foam roller perpendicular to your spine at mid-back. Support your head with your hands. Gently extend over the roller, segment by segment, moving the roller up your mid-back.',
        sets: 3,
        reps: '10-12 extensions, moving roller to 3-4 positions',
        equipment: ['foam_roller'],
        noEquipmentAlternative: 'Roll up a towel tightly and place it perpendicular under your mid-back.',
        progressionCriteria: 'Can achieve full extension over the roller without pain at each segment',
        videoSearchTerm: 'foam roller thoracic extension mobilization'
      },
      {
        name: 'Open Book Rotations',
        description: 'Lie on your side with knees stacked and bent to 90°. Extend your top arm forward, then slowly rotate it open like a book, following with your eyes. Keep knees together.',
        sets: 3,
        reps: '8-10 each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Top arm reaches the floor on the opposite side while knees stay stacked',
        videoSearchTerm: 'open book thoracic rotation exercise'
      },
      {
        name: 'Cat-Cow with Focus on Thoracic',
        description: 'On hands and knees, perform cat-cow but focus the movement on your mid-back rather than lumbar spine. Think of pushing through the shoulder blades (cat) and dropping the chest (cow).',
        sets: 3,
        reps: '10-12',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can isolate thoracic movement without excessive lumbar motion',
        videoSearchTerm: 'cat cow thoracic spine focus mobility'
      },
      {
        name: 'Supported Thoracic Extension on Blocks',
        description: 'Place two yoga blocks — one supporting your mid-back and one under your head. Lie back over them with arms out to the side. Hold and breathe to open the chest and thoracic spine.',
        sets: 2,
        reps: '60-90s hold',
        equipment: ['yoga_block'],
        noEquipmentAlternative: 'Use rolled towels instead of blocks.',
        progressionCriteria: 'Can hold comfortably for 90s and feel opening in the mid-back',
        videoSearchTerm: 'yoga block thoracic extension supported stretch'
      }
    ],
    frequencyPerWeek: 5,
    expectedImprovementWeeks: 4
  },

  // === POOR HIP INTERNAL ROTATION ===
  {
    weaknessId: 'poor_hip_internal_rotation',
    exercises: [
      {
        name: '90/90 Hip Internal Rotation Stretch',
        description: 'Sit in a 90/90 position with both knees at 90°. Lean over your back leg to bias internal rotation. Hold and breathe into the stretch.',
        sets: 3,
        reps: '30-45s hold each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can sit upright in the position with both knees at full 90°',
        videoSearchTerm: '90 90 hip internal rotation stretch'
      },
      {
        name: 'Prone Hip Internal Rotation',
        description: 'Lie face down with knees bent to 90°. Let your feet fall outward (away from each other) under gravity. This passively stretches hip internal rotation.',
        sets: 3,
        reps: '30-45s hold',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Feet reach 45°+ from vertical bilaterally',
        videoSearchTerm: 'prone hip internal rotation passive stretch'
      },
      {
        name: 'Seated Hip Internal Rotation PAILs/RAILs',
        description: 'Sit on a chair with feet wide. Push one knee inward (internal rotation). At end range, push the foot into the floor (PAIL) for 10s, then actively pull deeper (RAIL) for 10s.',
        sets: 2,
        reps: '5 cycles each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Gaining 3-5° of active range per week',
        videoSearchTerm: 'hip internal rotation PAILs RAILs seated'
      }
    ],
    frequencyPerWeek: 4,
    expectedImprovementWeeks: 6
  },

  // === POOR HIP EXTERNAL ROTATION ===
  {
    weaknessId: 'poor_hip_external_rotation',
    exercises: [
      {
        name: 'Figure-Four Stretch',
        description: 'Lie on your back, cross one ankle over the opposite knee. Pull the bottom leg toward your chest until you feel a deep stretch in the glute and hip of the crossed leg.',
        sets: 3,
        reps: '30-45s hold each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Shin of crossed leg becomes parallel to the floor during the stretch',
        videoSearchTerm: 'figure four stretch piriformis glute'
      },
      {
        name: '90/90 Hip External Rotation Stretch',
        description: 'Sit in a 90/90 position. Lean forward over your front leg, keeping chest tall. Focus on the external rotation of the front hip.',
        sets: 3,
        reps: '30-45s hold each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can fold chest to knee with front shin flat on the ground',
        videoSearchTerm: '90 90 stretch external rotation hip mobility'
      },
      {
        name: 'Pigeon Pose Progression',
        description: 'From hands and knees, bring one knee behind the same-side wrist. Extend the back leg. Walk hands forward to deepen the stretch. Use a block under the hip if needed.',
        sets: 2,
        reps: '45-60s hold each side',
        equipment: ['yoga_block'],
        noEquipmentAlternative: 'Use a pillow or folded towel under the hip for support.',
        progressionCriteria: 'Can fold forward comfortably without the block for hip support',
        videoSearchTerm: 'pigeon pose hip opener progression'
      },
      {
        name: 'Hip CARs (Controlled Articular Rotations)',
        description: 'Stand on one leg holding a wall. Lift the other knee to hip height, rotate it out to the side, extend behind you, then reverse. Move as slowly as possible through the full range.',
        sets: 2,
        reps: '5 circles each direction, each leg',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Smooth, controlled circles through full range without torso compensation',
        videoSearchTerm: 'hip CARs controlled articular rotations'
      }
    ],
    frequencyPerWeek: 4,
    expectedImprovementWeeks: 6
  },

  // === WEAK GLUTES ===
  {
    weaknessId: 'weak_glutes',
    exercises: [
      {
        name: 'Banded Clamshells',
        description: 'Lie on your side with a medium band around your knees, knees bent to 90°. Keep feet together and open your top knee like a clamshell against the band resistance.',
        sets: 3,
        reps: '15-20 each side',
        equipment: ['band_medium'],
        noEquipmentAlternative: 'Perform without the band, focusing on slow, controlled movement.',
        progressionCriteria: 'Can complete 20 reps with heavy band and full range',
        videoSearchTerm: 'banded clamshells glute medius exercise'
      },
      {
        name: 'Glute Bridges',
        description: 'Lie on your back with knees bent, feet flat. Drive through your heels to lift your hips until your body forms a straight line from knees to shoulders. Squeeze glutes hard at the top.',
        sets: 3,
        reps: '12-15',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can perform single-leg glute bridges for 10 reps each side',
        videoSearchTerm: 'glute bridge exercise proper form'
      },
      {
        name: 'Banded Lateral Walks',
        description: 'Place a medium band around your ankles or just above your knees. Get into a quarter squat and take controlled steps to the side, keeping tension on the band.',
        sets: 3,
        reps: '15 steps each direction',
        equipment: ['band_medium'],
        noEquipmentAlternative: 'Perform lateral lunges or standing hip abductions.',
        progressionCriteria: 'Can maintain a low squat position for all 15 steps without rising',
        videoSearchTerm: 'banded lateral walk monster walk glutes'
      },
      {
        name: 'Single-Leg Romanian Deadlift',
        description: 'Stand on one leg and hinge at the hips, extending the free leg behind you. Reach toward the ground, then drive back up by squeezing the glute.',
        sets: 3,
        reps: '8-10 each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can perform with a kettlebell or dumbbell for 10 controlled reps',
        videoSearchTerm: 'single leg romanian deadlift glute exercise'
      }
    ],
    frequencyPerWeek: 4,
    expectedImprovementWeeks: 6
  },

  // === POOR SCAPULAR CONTROL ===
  {
    weaknessId: 'poor_scapular_control',
    exercises: [
      {
        name: 'Band Pull-Aparts',
        description: 'Hold a light band in front of you at shoulder height, arms extended. Pull the band apart by retracting your shoulder blades until the band touches your chest.',
        sets: 3,
        reps: '15-20',
        equipment: ['band_light'],
        noEquipmentAlternative: 'Perform prone Y-T-W raises on the floor.',
        progressionCriteria: 'Can perform 20 reps with medium band with full scapular retraction',
        videoSearchTerm: 'band pull aparts scapular retraction'
      },
      {
        name: 'Scapular Push-Ups',
        description: 'In a plank position, keep arms straight and protract (push away from floor) and retract (let chest sink between shoulder blades) your scapulae. Only your shoulder blades move.',
        sets: 3,
        reps: '12-15',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can perform with visible scapular movement and no elbow bend',
        videoSearchTerm: 'scapular push ups serratus anterior'
      },
      {
        name: 'Prone Y-T-W Raises',
        description: 'Lie face down with arms extended. Raise arms into a Y position (overhead), T position (out to sides), and W position (elbows bent). Squeeze shoulder blades on each rep.',
        sets: 3,
        reps: '8-10 of each position',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can hold each position for 3 seconds with thumbs pointed up',
        videoSearchTerm: 'prone Y T W raises scapular stability'
      },
      {
        name: 'Wall Slides',
        description: 'Stand with back against a wall, arms in a "W" position with elbows, wrists, and hands touching the wall. Slide arms up to a "Y" and back down while maintaining wall contact.',
        sets: 3,
        reps: '10-12',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Full range wall slide with no part of the arm losing wall contact',
        videoSearchTerm: 'wall slides scapular control overhead mobility'
      }
    ],
    frequencyPerWeek: 4,
    expectedImprovementWeeks: 5
  },

  // === LIMITED SHOULDER FLEXION ===
  {
    weaknessId: 'limited_shoulder_flexion',
    exercises: [
      {
        name: 'PVC Pipe Shoulder Pass-Throughs',
        description: 'Hold a PVC pipe or dowel with a wide grip. With straight arms, slowly raise it overhead and behind your back, then return. Narrow your grip as mobility improves.',
        sets: 3,
        reps: '10-12',
        equipment: ['pvc_pipe'],
        noEquipmentAlternative: 'Use a resistance band held wide, a towel, or a broomstick.',
        progressionCriteria: 'Can perform with shoulder-width grip or narrower',
        videoSearchTerm: 'PVC pipe shoulder pass through dislocate'
      },
      {
        name: 'Lat Stretch on Foam Roller',
        description: 'Kneel beside a foam roller placed on the floor. Place one arm on the roller with thumb up. Sit your hips back and let your chest sink toward the floor to stretch the lat.',
        sets: 3,
        reps: '30-45s hold each side',
        equipment: ['foam_roller'],
        noEquipmentAlternative: 'Perform the stretch using a bench, chair seat, or doorframe instead.',
        progressionCriteria: 'Can achieve a deep stretch with arm in line with the ear',
        videoSearchTerm: 'lat stretch foam roller kneeling'
      },
      {
        name: 'Active Flexion with Strap Assist',
        description: 'Hold a yoga strap overhead with both hands. Actively raise arms as high as possible, then use the strap to gently pull further into overhead range.',
        sets: 3,
        reps: '10-12 active reps + 15s hold at top',
        equipment: ['yoga_strap'],
        noEquipmentAlternative: 'Hold a towel between both hands and perform the same movement.',
        progressionCriteria: 'Active range reaches 170°+ without strap assistance',
        videoSearchTerm: 'strap assisted shoulder flexion overhead mobility'
      },
      {
        name: 'Doorway Pec Stretch',
        description: 'Stand in a doorway with arms at 90° on the frame. Step one foot through and lean forward to stretch the pecs and front shoulders. Try at three heights: low, mid, and high.',
        sets: 2,
        reps: '30s hold at each height',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can lean fully through the doorway at all three heights without pain',
        videoSearchTerm: 'doorway pec stretch chest opener'
      }
    ],
    frequencyPerWeek: 5,
    expectedImprovementWeeks: 5
  },

  // === LUMBAR STIFFNESS ===
  {
    weaknessId: 'lumbar_stiffness',
    exercises: [
      {
        name: 'Supine Lumbar Rotation',
        description: 'Lie on your back with knees bent. Slowly drop both knees to one side, keeping shoulders flat on the floor. Hold, then switch sides.',
        sets: 3,
        reps: '30s hold each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Knees reach the floor while both shoulders stay flat',
        videoSearchTerm: 'supine lumbar rotation stretch lower back'
      },
      {
        name: 'Cat-Cow Focus on Lumbar',
        description: 'On hands and knees, perform cat-cow but isolate the movement to your lower back. Think of tucking and untucking your tailbone while keeping your upper back still.',
        sets: 3,
        reps: '10-12',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can clearly articulate each lumbar vertebra through the movement',
        videoSearchTerm: 'cat cow lumbar segmental mobility'
      },
      {
        name: 'Child\'s Pose with Lateral Reach',
        description: 'From child\'s pose, walk your hands to one side to add a lateral stretch to the lumbar spine and QL. Hold each side.',
        sets: 3,
        reps: '30s hold each side',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can sit fully back on heels while reaching to the side',
        videoSearchTerm: 'child pose lateral stretch QL lumbar'
      },
      {
        name: 'Lacrosse Ball QL Release',
        description: 'Lie on your back with a lacrosse ball placed between your lowest ribs and the top of your pelvis, just to the side of the spine. Apply gentle pressure and breathe.',
        sets: 2,
        reps: '60-90s each side',
        equipment: ['lacrosse_ball'],
        noEquipmentAlternative: 'Use a tennis ball (gentler) or perform standing side bends instead.',
        progressionCriteria: 'Reduced sensitivity in the QL area and improved lateral flexion',
        videoSearchTerm: 'lacrosse ball QL release quadratus lumborum'
      }
    ],
    frequencyPerWeek: 4,
    expectedImprovementWeeks: 4
  },

  // === POOR BALANCE ===
  {
    weaknessId: 'poor_balance',
    exercises: [
      {
        name: 'Single Leg Stance Progression',
        description: 'Stand on one leg. Progress through: eyes open on firm surface, eyes closed on firm surface, eyes open on soft surface (pillow), eyes closed on soft surface.',
        sets: 3,
        reps: '30s hold each leg',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can hold eyes-closed on a soft surface for 30s each leg',
        videoSearchTerm: 'single leg balance progression exercises'
      },
      {
        name: 'Tandem Stance (Heel-to-Toe)',
        description: 'Stand with one foot directly in front of the other, heel touching toe. Hold for 30 seconds, then switch which foot is in front.',
        sets: 3,
        reps: '30s each position',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can hold tandem stance with eyes closed for 30s',
        videoSearchTerm: 'tandem stance balance exercise heel to toe'
      },
      {
        name: 'Single Leg Reach',
        description: 'Stand on one leg and reach the free foot forward, to the side, and behind you (like a star pattern), tapping the floor lightly. Return to center between each reach.',
        sets: 3,
        reps: '5 reaches in each direction, each leg',
        equipment: [],
        noEquipmentAlternative: null,
        progressionCriteria: 'Can reach in all directions without losing balance or touching down',
        videoSearchTerm: 'single leg star reach balance exercise Y balance'
      },
      {
        name: 'Banded Single Leg Stance',
        description: 'Stand on one leg with a light band around the ankles. Use the free leg to pull the band in various directions while maintaining balance on the standing leg.',
        sets: 2,
        reps: '10 pulls each direction, each leg',
        equipment: ['band_light'],
        noEquipmentAlternative: 'Perform single leg reaches without the band.',
        progressionCriteria: 'Can complete all reps with a medium band without losing balance',
        videoSearchTerm: 'banded single leg balance perturbation exercise'
      }
    ],
    frequencyPerWeek: 5,
    expectedImprovementWeeks: 4
  }
];


// --- Utility Functions ---

export function getEquipmentById(id) {
  return equipment.find(e => e.id === id);
}

/**
 * Get the improvement program for a specific weakness.
 */
export function getProgramForWeakness(weaknessId) {
  return improvementPrograms.find(p => p.weaknessId === weaknessId) || null;
}

/**
 * Get all unique equipment needed across multiple weaknesses.
 * Returns array of equipment objects.
 */
export function getRequiredEquipment(weaknessIds) {
  const equipmentIds = new Set();

  for (const weaknessId of weaknessIds) {
    const program = getProgramForWeakness(weaknessId);
    if (!program) continue;

    for (const exercise of program.exercises) {
      for (const eqId of exercise.equipment) {
        equipmentIds.add(eqId);
      }
    }
  }

  return [...equipmentIds]
    .map(id => getEquipmentById(id))
    .filter(Boolean);
}

/**
 * Returns equipment to purchase, sorted by priority.
 * Excludes equipment the user already owns.
 */
export function getRecommendedPurchases(weaknessIds, ownedEquipmentIds = []) {
  const needed = getRequiredEquipment(weaknessIds);
  const ownedSet = new Set(ownedEquipmentIds);

  const priorityOrder = { essential: 0, recommended: 1, nice_to_have: 2 };

  return needed
    .filter(e => !ownedSet.has(e.id))
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}
