// MediaPipe Pose Landmark indices:
// 0=nose, 11=left_shoulder, 12=right_shoulder, 13=left_elbow, 14=right_elbow,
// 15=left_wrist, 16=right_wrist, 23=left_hip, 24=right_hip, 25=left_knee,
// 26=right_knee, 27=left_ankle, 28=right_ankle

export const stretches = [
  // === NECK ===
  {
    id: "chin_tuck",
    name: "Chin Tucks",
    region: "neck",
    goals: ["joint_pain_relief", "mobility"],
    difficulty: "beginner",
    duration: 20,
    sides: 1,
    cameraAngle: "side",
    description: "Retract your chin straight back to align your head over your spine, reducing forward head posture.",
    instructions: [
      "Sit or stand tall with shoulders relaxed",
      "Look straight ahead",
      "Pull your chin straight back as if making a double chin",
      "Hold for 3 seconds, then release",
      "Repeat for the duration"
    ],
    targetAngles: {
      head_alignment: { landmarks: [0, 12, 24], min: 160, max: 180, label: "Head Alignment" }
    },
    formCues: [
      { condition: "head_alignment < 150", message: "Pull your chin back more — imagine a string pulling the back of your head up" }
    ]
  },
  {
    id: "lateral_neck_stretch",
    name: "Lateral Neck Stretch",
    region: "neck",
    goals: ["flexibility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 20,
    sides: 2,
    cameraAngle: "front",
    description: "Gently tilt your head to each side to stretch the upper trapezius and scalene muscles.",
    instructions: [
      "Sit tall with shoulders relaxed",
      "Slowly tilt your right ear toward your right shoulder",
      "Use your right hand to gently apply light pressure on the left side of your head",
      "Keep the opposite shoulder pressed down",
      "Hold, then switch sides"
    ],
    targetAngles: {
      neck_tilt: { landmarks: [12, 0, 11], min: 60, max: 80, label: "Neck Tilt" }
    },
    formCues: [
      { condition: "neck_tilt > 85", message: "Don't tilt so far — keep it gentle" },
      { condition: "neck_tilt < 50", message: "Tilt your head a bit more toward your shoulder" }
    ]
  },
  {
    id: "neck_rotations",
    name: "Neck Rotations",
    region: "neck",
    goals: ["mobility", "rom_increase"],
    difficulty: "beginner",
    duration: 20,
    sides: 2,
    cameraAngle: "front",
    description: "Slowly rotate your head side to side to improve cervical rotation range of motion.",
    instructions: [
      "Sit tall with shoulders relaxed",
      "Slowly turn your head to look over your right shoulder",
      "Hold for 3 seconds at end range",
      "Return to center and repeat to the left",
      "Move slowly and controlled"
    ],
    targetAngles: {
      head_rotation: { landmarks: [11, 0, 12], min: 40, max: 70, label: "Head Rotation" }
    },
    formCues: [
      { condition: "head_rotation < 35", message: "Try to rotate further — look over your shoulder" }
    ]
  },

  // === SHOULDERS ===
  {
    id: "cross_body_shoulder_stretch",
    name: "Cross-Body Shoulder Stretch",
    region: "shoulders",
    goals: ["flexibility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "front",
    description: "Pull one arm across your body to stretch the posterior deltoid and rotator cuff.",
    instructions: [
      "Stand tall with feet shoulder-width apart",
      "Bring your right arm across your chest",
      "Use your left hand to pull the right arm closer to your body",
      "Keep the stretching arm straight",
      "Hold, then switch sides"
    ],
    targetAngles: {
      shoulder_adduction: { landmarks: [14, 12, 24], min: 15, max: 35, label: "Shoulder Adduction" }
    },
    formCues: [
      { condition: "shoulder_adduction > 40", message: "Pull your arm closer across your body" },
      { condition: "shoulder_adduction < 10", message: "Don't force it — ease off slightly" }
    ]
  },
  {
    id: "doorway_stretch",
    name: "Doorway Chest Stretch",
    region: "shoulders",
    goals: ["flexibility", "mobility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 30,
    sides: 1,
    cameraAngle: "front",
    description: "Open your chest and stretch the pectorals by leaning through a doorway with arms raised.",
    instructions: [
      "Stand in a doorway with arms raised to 90 degrees",
      "Place forearms on the door frame",
      "Step one foot forward and lean through the doorway",
      "Feel the stretch across your chest and front of shoulders",
      "Keep core engaged and don't arch your lower back"
    ],
    targetAngles: {
      shoulder_angle: { landmarks: [13, 11, 23], min: 80, max: 100, label: "Shoulder Angle" },
      elbow_angle: { landmarks: [15, 13, 11], min: 85, max: 95, label: "Elbow Angle" }
    },
    formCues: [
      { condition: "shoulder_angle < 75", message: "Raise your arms higher to 90 degrees" },
      { condition: "shoulder_angle > 110", message: "Lower your arms — keep them at 90 degrees" }
    ]
  },
  {
    id: "shoulder_dislocates",
    name: "Shoulder Dislocates",
    region: "shoulders",
    goals: ["mobility", "rom_increase"],
    difficulty: "intermediate",
    duration: 30,
    sides: 1,
    cameraAngle: "front",
    description: "Using a band or stick, rotate arms overhead and behind your back in a wide arc to improve shoulder mobility.",
    instructions: [
      "Hold a stick or band wider than shoulder width",
      "With straight arms, slowly raise the stick overhead",
      "Continue rotating it behind your back as far as comfortable",
      "Reverse the motion back to the starting position",
      "Use a wider grip if this is too difficult"
    ],
    targetAngles: {
      left_shoulder_flexion: { landmarks: [23, 11, 15], min: 160, max: 180, label: "L Shoulder Flexion" },
      right_shoulder_flexion: { landmarks: [24, 12, 16], min: 160, max: 180, label: "R Shoulder Flexion" }
    },
    formCues: [
      { condition: "left_shoulder_flexion < 140", message: "Try to get your arms further overhead" },
      { condition: "right_shoulder_flexion < 140", message: "Try to get your arms further overhead" }
    ]
  },
  {
    id: "wall_slides",
    name: "Wall Slides",
    region: "shoulders",
    goals: ["mobility", "strength", "rom_increase"],
    difficulty: "intermediate",
    duration: 30,
    sides: 1,
    cameraAngle: "side",
    description: "Slide your arms up a wall to improve overhead shoulder mobility and scapular control.",
    instructions: [
      "Stand with your back flat against a wall",
      "Place arms against the wall in a 'W' position",
      "Slowly slide arms up into a 'Y' position",
      "Keep your back, elbows, and wrists touching the wall",
      "Slowly lower back down and repeat"
    ],
    targetAngles: {
      shoulder_elevation: { landmarks: [23, 11, 15], min: 150, max: 180, label: "Shoulder Elevation" }
    },
    formCues: [
      { condition: "shoulder_elevation < 130", message: "Try to reach higher — keep arms against the wall" }
    ]
  },

  // === UPPER BACK ===
  {
    id: "cat_cow",
    name: "Cat-Cow Stretch",
    region: "upper_back",
    goals: ["mobility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 30,
    sides: 1,
    cameraAngle: "side",
    description: "Alternate between arching and rounding your spine on all fours to mobilize the thoracic spine.",
    instructions: [
      "Start on hands and knees, wrists under shoulders, knees under hips",
      "Inhale: drop your belly, lift your chest and tailbone (cow pose)",
      "Exhale: round your spine, tuck your chin and pelvis (cat pose)",
      "Move slowly with your breath",
      "Feel the movement through your entire spine"
    ],
    targetAngles: {
      spine_flexion: { landmarks: [12, 24, 26], min: 70, max: 130, label: "Spine Position" }
    },
    formCues: [
      { condition: "spine_flexion < 60", message: "Round your back more — push the ceiling away" },
      { condition: "spine_flexion > 140", message: "Arch your back more — drop your belly toward the floor" }
    ]
  },
  {
    id: "thoracic_rotation",
    name: "Thoracic Rotations",
    region: "upper_back",
    goals: ["mobility", "rom_increase"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "front",
    description: "Rotate your upper body while keeping hips stable to improve thoracic spine rotation.",
    instructions: [
      "Sit on the floor with legs crossed or in a chair",
      "Place your hands behind your head",
      "Rotate your upper body to the right, keeping hips facing forward",
      "Hold at end range for 2-3 seconds",
      "Return to center and rotate left"
    ],
    targetAngles: {
      torso_rotation: { landmarks: [11, 12, 24], min: 30, max: 60, label: "Torso Rotation" }
    },
    formCues: [
      { condition: "torso_rotation < 25", message: "Rotate further — lead with your chest" }
    ]
  },
  {
    id: "thread_the_needle",
    name: "Thread the Needle",
    region: "upper_back",
    goals: ["mobility", "flexibility", "rom_increase"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "front",
    description: "From all fours, thread one arm under your body to deeply rotate the thoracic spine.",
    instructions: [
      "Start on hands and knees",
      "Reach your right arm under your body toward the left",
      "Let your right shoulder and temple rest on the floor",
      "Extend your left arm overhead or use it to deepen the twist",
      "Hold, then switch sides"
    ],
    targetAngles: {
      shoulder_rotation: { landmarks: [15, 11, 23], min: 20, max: 50, label: "Shoulder Rotation" }
    },
    formCues: [
      { condition: "shoulder_rotation < 15", message: "Reach further under your body to deepen the stretch" }
    ]
  },

  // === LOWER BACK ===
  {
    id: "childs_pose",
    name: "Child's Pose",
    region: "lower_back",
    goals: ["flexibility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 30,
    sides: 1,
    cameraAngle: "side",
    description: "Kneel and fold forward to gently decompress and stretch the lower back.",
    instructions: [
      "Kneel on the floor with toes together, knees apart",
      "Sit back on your heels",
      "Fold forward, reaching arms out in front",
      "Rest your forehead on the floor",
      "Breathe deeply and relax into the stretch"
    ],
    targetAngles: {
      hip_flexion: { landmarks: [12, 24, 26], min: 30, max: 60, label: "Hip Flexion" },
      shoulder_reach: { landmarks: [24, 12, 16], min: 150, max: 180, label: "Arm Reach" }
    },
    formCues: [
      { condition: "hip_flexion > 65", message: "Sit back further onto your heels" },
      { condition: "shoulder_reach < 140", message: "Reach your arms further forward" }
    ]
  },
  {
    id: "knee_to_chest",
    name: "Knee to Chest",
    region: "lower_back",
    goals: ["flexibility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "side",
    description: "Lying on your back, pull one knee toward your chest to stretch the lower back and glutes.",
    instructions: [
      "Lie on your back with legs extended",
      "Pull your right knee toward your chest",
      "Clasp your hands around your shin or behind your thigh",
      "Keep the opposite leg flat on the floor",
      "Hold, then switch sides"
    ],
    targetAngles: {
      hip_flexion: { landmarks: [12, 24, 26], min: 110, max: 140, label: "Hip Flexion" }
    },
    formCues: [
      { condition: "hip_flexion < 100", message: "Pull your knee closer to your chest" },
      { condition: "hip_flexion > 145", message: "Ease off slightly — don't force it" }
    ]
  },
  {
    id: "seated_spinal_twist",
    name: "Seated Spinal Twist",
    region: "lower_back",
    goals: ["mobility", "flexibility"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "front",
    description: "Sit and twist your torso to mobilize the lumbar and thoracic spine.",
    instructions: [
      "Sit on the floor with legs extended",
      "Bend your right knee and cross it over your left leg",
      "Place your left elbow on the outside of your right knee",
      "Twist your torso to the right, looking over your right shoulder",
      "Hold, then switch sides"
    ],
    targetAngles: {
      torso_rotation: { landmarks: [11, 12, 24], min: 30, max: 55, label: "Torso Rotation" }
    },
    formCues: [
      { condition: "torso_rotation < 25", message: "Rotate further — use your elbow against your knee for leverage" }
    ]
  },
  {
    id: "pelvic_tilts",
    name: "Pelvic Tilts",
    region: "lower_back",
    goals: ["mobility", "strength", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 25,
    sides: 1,
    cameraAngle: "side",
    description: "Lying on your back, alternate between arching and flattening your lower back to mobilize the lumbar spine.",
    instructions: [
      "Lie on your back with knees bent, feet flat on the floor",
      "Flatten your lower back against the floor by tilting your pelvis up",
      "Hold for 3 seconds",
      "Then arch your lower back slightly off the floor",
      "Alternate slowly between the two positions"
    ],
    targetAngles: {
      pelvic_angle: { landmarks: [12, 24, 26], min: 140, max: 170, label: "Pelvic Tilt" }
    },
    formCues: [
      { condition: "pelvic_angle < 130", message: "Don't tilt so aggressively — keep the movement small and controlled" }
    ]
  },

  // === HIPS ===
  {
    id: "ninety_ninety",
    name: "90/90 Hip Stretch",
    region: "hips",
    goals: ["mobility", "rom_increase"],
    difficulty: "intermediate",
    duration: 30,
    sides: 2,
    cameraAngle: "front",
    description: "Sit with both legs at 90 degrees to open the hips and improve internal/external rotation.",
    instructions: [
      "Sit on the floor with your right leg in front, bent at 90 degrees",
      "Place your left leg to the side, also bent at 90 degrees",
      "Keep your torso tall and square",
      "Lean forward over your front shin to deepen the stretch",
      "Hold, then switch sides"
    ],
    targetAngles: {
      front_knee: { landmarks: [24, 26, 28], min: 85, max: 95, label: "Front Knee" },
      rear_knee: { landmarks: [23, 25, 27], min: 85, max: 95, label: "Rear Knee" }
    },
    formCues: [
      { condition: "front_knee < 75", message: "Open your front knee to a wider 90-degree angle" },
      { condition: "rear_knee < 75", message: "Adjust your back leg to a true 90-degree angle" }
    ]
  },
  {
    id: "pigeon_pose",
    name: "Pigeon Pose",
    region: "hips",
    goals: ["flexibility", "joint_pain_relief"],
    difficulty: "intermediate",
    duration: 30,
    sides: 2,
    cameraAngle: "side",
    description: "A deep hip opener that stretches the hip flexors, glutes, and piriformis.",
    instructions: [
      "From a hands-and-knees position, bring your right knee forward behind your right wrist",
      "Extend your left leg straight back",
      "Square your hips toward the floor",
      "Walk your hands forward and fold over your front leg",
      "Hold, then switch sides"
    ],
    targetAngles: {
      rear_hip_extension: { landmarks: [25, 23, 11], min: 155, max: 180, label: "Hip Extension" },
      front_knee_angle: { landmarks: [23, 25, 27], min: 60, max: 90, label: "Front Knee" }
    },
    formCues: [
      { condition: "rear_hip_extension < 145", message: "Extend your back leg further behind you" },
      { condition: "front_knee_angle > 95", message: "Bring your front shin more parallel to the front of your mat" }
    ]
  },
  {
    id: "hip_flexor_lunge",
    name: "Hip Flexor Lunge Stretch",
    region: "hips",
    goals: ["flexibility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 30,
    sides: 2,
    cameraAngle: "side",
    description: "Step into a deep lunge to stretch the hip flexors and quads of the rear leg.",
    instructions: [
      "Kneel on your right knee with left foot forward",
      "Keep your torso upright and core engaged",
      "Shift your weight forward until you feel a deep stretch in the right hip flexor",
      "Hold for 30 seconds, then switch sides"
    ],
    targetAngles: {
      rear_hip_extension: { landmarks: [25, 23, 11], min: 160, max: 180, label: "Hip Extension" },
      front_knee: { landmarks: [23, 25, 27], min: 85, max: 100, label: "Front Knee" }
    },
    formCues: [
      { condition: "rear_hip_extension < 140", message: "Push your hips forward more" },
      { condition: "front_knee < 80", message: "Don't let your knee go past your toes" }
    ]
  },
  {
    id: "frog_stretch",
    name: "Frog Stretch",
    region: "hips",
    goals: ["flexibility", "rom_increase"],
    difficulty: "intermediate",
    duration: 30,
    sides: 1,
    cameraAngle: "front",
    description: "A wide-knee stretch on all fours that deeply opens the inner thighs and groin.",
    instructions: [
      "Start on all fours",
      "Widen your knees as far apart as comfortable",
      "Keep your ankles in line with your knees, feet turned out",
      "Slowly rock your hips back toward your heels",
      "Hold at a comfortable depth and breathe"
    ],
    targetAngles: {
      left_hip_abduction: { landmarks: [24, 23, 25], min: 70, max: 110, label: "L Hip Abduction" },
      right_hip_abduction: { landmarks: [23, 24, 26], min: 70, max: 110, label: "R Hip Abduction" }
    },
    formCues: [
      { condition: "left_hip_abduction < 60", message: "Try to widen your knees more" },
      { condition: "right_hip_abduction < 60", message: "Try to widen your knees more" }
    ]
  },
  {
    id: "hip_cars",
    name: "Hip CARs",
    region: "hips",
    goals: ["mobility", "rom_increase", "strength"],
    difficulty: "intermediate",
    duration: 30,
    sides: 2,
    cameraAngle: "side",
    description: "Controlled Articular Rotations — slowly rotate the hip through its full range of motion to improve joint health.",
    instructions: [
      "Stand on your left leg, holding a wall for balance",
      "Lift your right knee to hip height",
      "Slowly rotate the knee out to the side",
      "Continue the circle by extending the leg behind you",
      "Reverse the circle. Move as slowly as possible"
    ],
    targetAngles: {
      hip_flexion: { landmarks: [12, 24, 26], min: 80, max: 120, label: "Hip Flexion" }
    },
    formCues: [
      { condition: "hip_flexion < 70", message: "Try to lift your knee higher" }
    ]
  },

  // === KNEES ===
  {
    id: "quad_stretch",
    name: "Standing Quad Stretch",
    region: "knees",
    goals: ["flexibility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "side",
    description: "Pull your heel toward your glutes to stretch the quadriceps and improve knee flexion.",
    instructions: [
      "Stand on your left leg, holding a wall for balance if needed",
      "Bend your right knee and grab your right ankle behind you",
      "Pull your heel toward your glutes",
      "Keep your knees together and torso upright",
      "Hold, then switch sides"
    ],
    targetAngles: {
      knee_flexion: { landmarks: [24, 26, 28], min: 120, max: 150, label: "Knee Flexion" }
    },
    formCues: [
      { condition: "knee_flexion < 110", message: "Pull your heel closer to your glutes" },
      { condition: "knee_flexion > 155", message: "Ease off slightly — don't force the knee" }
    ]
  },
  {
    id: "hamstring_stretch",
    name: "Standing Hamstring Stretch",
    region: "knees",
    goals: ["flexibility", "rom_increase"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "side",
    description: "Hinge at the hips to stretch the hamstrings with a straight leg.",
    instructions: [
      "Stand tall and place your right heel on a low surface in front of you",
      "Keep the right leg straight",
      "Hinge forward at the hips with a flat back",
      "Reach toward your toes until you feel a stretch behind your thigh",
      "Hold, then switch sides"
    ],
    targetAngles: {
      hip_hinge: { landmarks: [12, 24, 26], min: 100, max: 140, label: "Hip Hinge" },
      knee_extension: { landmarks: [24, 26, 28], min: 165, max: 180, label: "Knee Extension" }
    },
    formCues: [
      { condition: "hip_hinge < 90", message: "Hinge forward more at the hips — keep your back flat" },
      { condition: "knee_extension < 160", message: "Keep your leg straight — don't bend the knee" }
    ]
  },
  {
    id: "calf_raises",
    name: "Calf Raises",
    region: "knees",
    goals: ["strength", "mobility"],
    difficulty: "beginner",
    duration: 25,
    sides: 1,
    cameraAngle: "side",
    description: "Rise up on your toes to strengthen the calves and support knee stability.",
    instructions: [
      "Stand with feet hip-width apart near a wall for balance",
      "Slowly rise up onto your toes as high as possible",
      "Hold at the top for 2 seconds",
      "Slowly lower back down",
      "Repeat for the duration"
    ],
    targetAngles: {
      ankle_plantar_flexion: { landmarks: [26, 28, 32], min: 130, max: 160, label: "Ankle Extension" }
    },
    formCues: [
      { condition: "ankle_plantar_flexion < 120", message: "Rise higher onto your toes" }
    ]
  },

  // === ANKLES & WRISTS ===
  {
    id: "ankle_cars",
    name: "Ankle CARs",
    region: "ankles_wrists",
    goals: ["mobility", "rom_increase"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "side",
    description: "Controlled Articular Rotations for the ankle — circle the foot to improve ankle mobility.",
    instructions: [
      "Sit in a chair or on the floor with one leg crossed over the other",
      "Slowly circle your foot clockwise through its full range",
      "Complete 5 circles, then reverse direction",
      "Move as slowly and controlled as possible",
      "Switch feet"
    ],
    targetAngles: {
      ankle_rom: { landmarks: [25, 27, 31], min: 60, max: 120, label: "Ankle ROM" }
    },
    formCues: [
      { condition: "ankle_rom < 50", message: "Try to make bigger, fuller circles" }
    ]
  },
  {
    id: "wrist_flexor_stretch",
    name: "Wrist Flexor Stretch",
    region: "ankles_wrists",
    goals: ["flexibility", "joint_pain_relief"],
    difficulty: "beginner",
    duration: 20,
    sides: 2,
    cameraAngle: "front",
    description: "Extend your arm and pull fingers back to stretch the wrist flexors.",
    instructions: [
      "Extend your right arm straight in front with palm facing up",
      "Use your left hand to gently pull fingers down and back",
      "Keep the arm straight",
      "Feel the stretch along the inside of your forearm",
      "Hold, then switch sides"
    ],
    targetAngles: {
      elbow_extension: { landmarks: [12, 14, 16], min: 165, max: 180, label: "Elbow Extension" }
    },
    formCues: [
      { condition: "elbow_extension < 155", message: "Keep your arm straight — don't bend the elbow" }
    ]
  },
  {
    id: "calf_stretch",
    name: "Wall Calf Stretch",
    region: "ankles_wrists",
    goals: ["flexibility", "rom_increase"],
    difficulty: "beginner",
    duration: 25,
    sides: 2,
    cameraAngle: "side",
    description: "Lean against a wall with one leg back to stretch the calf and improve ankle dorsiflexion.",
    instructions: [
      "Stand facing a wall, hands on the wall at shoulder height",
      "Step your right foot back about 2-3 feet",
      "Keep the right heel pressed into the floor and leg straight",
      "Lean forward until you feel a stretch in your right calf",
      "Hold, then switch sides"
    ],
    targetAngles: {
      rear_ankle_angle: { landmarks: [25, 27, 31], min: 70, max: 90, label: "Ankle Angle" },
      rear_knee_extension: { landmarks: [23, 25, 27], min: 165, max: 180, label: "Knee Extension" }
    },
    formCues: [
      { condition: "rear_knee_extension < 160", message: "Keep your back leg straight — don't bend the knee" },
      { condition: "rear_ankle_angle > 95", message: "Press your heel firmly into the floor" }
    ]
  },

  // === FULL BODY ===
  {
    id: "worlds_greatest_stretch",
    name: "World's Greatest Stretch",
    region: "full_body",
    goals: ["mobility", "flexibility"],
    difficulty: "intermediate",
    duration: 30,
    sides: 2,
    cameraAngle: "side",
    description: "A compound mobility drill combining a lunge with thoracic rotation to open hips, hamstrings, and upper back.",
    instructions: [
      "Step into a deep forward lunge with your right foot",
      "Place your left hand on the floor inside your right foot",
      "Rotate your torso to the right, reaching your right arm to the ceiling",
      "Hold for 5 seconds, then place both hands down",
      "Straighten your front leg for a hamstring stretch, then switch sides"
    ],
    targetAngles: {
      front_hip: { landmarks: [12, 24, 26], min: 80, max: 110, label: "Front Hip" },
      rear_hip_extension: { landmarks: [25, 23, 11], min: 155, max: 180, label: "Rear Hip Extension" }
    },
    formCues: [
      { condition: "rear_hip_extension < 145", message: "Extend your back leg further" },
      { condition: "front_hip > 115", message: "Sink deeper into the lunge" }
    ]
  },
  {
    id: "inchworms",
    name: "Inchworms",
    region: "full_body",
    goals: ["mobility", "strength"],
    difficulty: "intermediate",
    duration: 30,
    sides: 1,
    cameraAngle: "side",
    description: "Walk your hands out to a plank and back to your feet for a dynamic full-body mobility warm-up.",
    instructions: [
      "Stand tall with feet hip-width apart",
      "Hinge forward and place hands on the floor",
      "Walk your hands out to a high plank position",
      "Hold the plank for 2 seconds",
      "Walk your hands back to your feet and stand up"
    ],
    targetAngles: {
      plank_body_line: { landmarks: [12, 24, 28], min: 165, max: 180, label: "Body Line" },
      hip_hinge: { landmarks: [12, 24, 26], min: 60, max: 100, label: "Hip Hinge" }
    },
    formCues: [
      { condition: "plank_body_line < 155", message: "Keep your body in a straight line in plank — don't sag your hips" }
    ]
  },
  {
    id: "sun_salutation",
    name: "Sun Salutation Flow",
    region: "full_body",
    goals: ["mobility", "flexibility", "strength"],
    difficulty: "intermediate",
    duration: 45,
    sides: 1,
    cameraAngle: "side",
    description: "A classic yoga flow that warms up the entire body through a sequence of linked postures.",
    instructions: [
      "Stand tall in mountain pose, arms overhead",
      "Forward fold — hinge at hips, hands toward floor",
      "Half lift — flat back, hands on shins",
      "Step or jump back to plank, lower to floor",
      "Cobra or upward dog — press chest up",
      "Push back to downward dog — hold 5 breaths",
      "Step forward, forward fold, rise to standing"
    ],
    targetAngles: {
      forward_fold: { landmarks: [12, 24, 26], min: 40, max: 80, label: "Forward Fold" },
      overhead_reach: { landmarks: [23, 11, 15], min: 160, max: 180, label: "Overhead Reach" }
    },
    formCues: [
      { condition: "forward_fold > 90", message: "Fold deeper — let your head hang heavy" },
      { condition: "overhead_reach < 150", message: "Reach your arms fully overhead" }
    ]
  }
];

export function getStretchById(id) {
  return stretches.find(s => s.id === id);
}

export function getStretchesByRegion(region) {
  return stretches.filter(s => s.region === region);
}

export function getStretchesByGoal(goal) {
  return stretches.filter(s => s.goals.includes(goal));
}

export const regions = [
  { id: "neck", name: "Neck", icon: "🦴" },
  { id: "shoulders", name: "Shoulders", icon: "💪" },
  { id: "upper_back", name: "Upper Back", icon: "🔄" },
  { id: "lower_back", name: "Lower Back", icon: "🦴" },
  { id: "hips", name: "Hips", icon: "🦵" },
  { id: "knees", name: "Knees", icon: "🦿" },
  { id: "ankles_wrists", name: "Ankles & Wrists", icon: "🤸" },
  { id: "full_body", name: "Full Body", icon: "🧘" }
];
