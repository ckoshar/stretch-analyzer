// Mobility Assessment Tests
// MediaPipe Pose Landmark indices:
// 0=nose, 11=left_shoulder, 12=right_shoulder, 13=left_elbow, 14=right_elbow,
// 15=left_wrist, 16=right_wrist, 23=left_hip, 24=right_hip, 25=left_knee,
// 26=right_knee, 27=left_ankle, 28=right_ankle, 29=left_heel, 30=right_heel,
// 31=left_foot_index, 32=right_foot_index

export const assessments = [
  // === 1. DEEP SQUAT TEST ===
  {
    id: 'deep_squat',
    name: 'Deep Squat Test',
    category: 'functional',
    description: 'Perform a full-depth bodyweight squat with arms overhead to assess hip, ankle, and thoracic mobility simultaneously.',
    purpose: 'Reveals limitations in hip flexion, ankle dorsiflexion, thoracic extension, and overall posterior chain mobility. A foundational movement screen.',
    angles: [
      {
        cameraPosition: 'front',
        instruction: 'Face the camera, feet shoulder-width apart. Squat as deep as possible with arms overhead.',
        measurements: [
          {
            name: 'knee_valgus_left',
            landmarks: [23, 25, 27],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'L Knee Alignment'
          },
          {
            name: 'knee_valgus_right',
            landmarks: [24, 26, 28],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'R Knee Alignment'
          },
          {
            name: 'stance_width',
            landmarks: [27, 23, 28],
            idealMin: 40,
            idealMax: 60,
            failThreshold: 30,
            label: 'Stance Width'
          }
        ]
      },
      {
        cameraPosition: 'side_right',
        instruction: 'Turn so your right side faces the camera. Squat as deep as possible with arms overhead.',
        measurements: [
          {
            name: 'hip_flexion',
            landmarks: [12, 24, 26],
            idealMin: 60,
            idealMax: 90,
            failThreshold: 110,
            label: 'Hip Flexion Depth'
          },
          {
            name: 'knee_flexion',
            landmarks: [24, 26, 28],
            idealMin: 40,
            idealMax: 70,
            failThreshold: 100,
            label: 'Knee Flexion'
          },
          {
            name: 'ankle_dorsiflexion',
            landmarks: [26, 28, 32],
            idealMin: 25,
            idealMax: 40,
            failThreshold: 15,
            label: 'Ankle Dorsiflexion'
          },
          {
            name: 'torso_angle',
            landmarks: [24, 12, 16],
            idealMin: 150,
            idealMax: 180,
            failThreshold: 120,
            label: 'Torso Upright / Arms Overhead'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 85, description: 'Full depth squat with arms overhead, heels down, knees tracking toes' },
      good: { min: 65, description: 'Thighs at or below parallel, minor form deviations' },
      fair: { min: 40, description: 'Partial squat depth, heels may lift, arms may fall forward' },
      poor: { min: 0, description: 'Cannot reach parallel, significant compensations present' }
    },
    weaknessIndicators: [
      {
        condition: 'hip_flexion > 110',
        weakness: 'hip_flexor_tightness',
        explanation: 'Inability to achieve deep hip flexion suggests tight hip flexors or weak glutes limiting squat depth.',
        severity: 'moderate'
      },
      {
        condition: 'ankle_dorsiflexion < 20',
        weakness: 'poor_ankle_dorsiflexion',
        explanation: 'Limited ankle bend forces compensatory forward lean or heel rise.',
        severity: 'moderate'
      },
      {
        condition: 'torso_angle < 130',
        weakness: 'thoracic_stiffness',
        explanation: 'Arms falling forward indicates limited thoracic extension or shoulder flexion.',
        severity: 'mild'
      },
      {
        condition: 'knee_valgus_left < 160',
        weakness: 'weak_glutes',
        explanation: 'Knees caving inward indicates weak glute medius and poor hip stability.',
        severity: 'moderate'
      },
      {
        condition: 'knee_valgus_right < 160',
        weakness: 'weak_glutes',
        explanation: 'Knees caving inward indicates weak glute medius and poor hip stability.',
        severity: 'moderate'
      }
    ],
    retestIntervalDays: 14
  },

  // === 2. OVERHEAD REACH TEST ===
  {
    id: 'overhead_reach',
    name: 'Overhead Reach Test',
    category: 'shoulder_mobility',
    description: 'Stand with your back against a wall and raise both arms overhead as far as possible while keeping your back flat.',
    purpose: 'Measures shoulder flexion range of motion and identifies restrictions from tight lats, pecs, or thoracic kyphosis.',
    angles: [
      {
        cameraPosition: 'front',
        instruction: 'Face the camera with your back against a wall. Raise both arms overhead keeping elbows straight.',
        measurements: [
          {
            name: 'left_shoulder_flexion',
            landmarks: [23, 11, 15],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 140,
            label: 'L Shoulder Flexion'
          },
          {
            name: 'right_shoulder_flexion',
            landmarks: [24, 12, 16],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 140,
            label: 'R Shoulder Flexion'
          },
          {
            name: 'arm_symmetry',
            landmarks: [15, 0, 16],
            idealMin: 165,
            idealMax: 180,
            failThreshold: 140,
            label: 'Arm Symmetry'
          }
        ]
      },
      {
        cameraPosition: 'side_right',
        instruction: 'Turn your right side to the camera, back against the wall. Raise both arms overhead.',
        measurements: [
          {
            name: 'shoulder_flexion_side',
            landmarks: [24, 12, 16],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 140,
            label: 'Shoulder Flexion (Side View)'
          },
          {
            name: 'low_back_arch',
            landmarks: [12, 24, 26],
            idealMin: 165,
            idealMax: 180,
            failThreshold: 145,
            label: 'Low Back Position'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 90, description: 'Arms reach fully overhead (170+°) with back flat against wall' },
      good: { min: 70, description: 'Arms within 15° of full overhead, minimal back arch' },
      fair: { min: 45, description: 'Arms reach 140-155°, some low back compensation' },
      poor: { min: 0, description: 'Arms below 140°, significant back arching required' }
    },
    weaknessIndicators: [
      {
        condition: 'left_shoulder_flexion < 155',
        weakness: 'limited_shoulder_flexion',
        explanation: 'Left shoulder cannot reach full overhead position, likely tight lats or pec minor.',
        severity: 'moderate'
      },
      {
        condition: 'right_shoulder_flexion < 155',
        weakness: 'limited_shoulder_flexion',
        explanation: 'Right shoulder cannot reach full overhead position, likely tight lats or pec minor.',
        severity: 'moderate'
      },
      {
        condition: 'low_back_arch < 150',
        weakness: 'thoracic_stiffness',
        explanation: 'Excessive low back arching to get arms overhead indicates thoracic spine restriction.',
        severity: 'moderate'
      },
      {
        condition: 'shoulder_flexion_side < 145',
        weakness: 'shoulder_impingement',
        explanation: 'Significant restriction in overhead reach may indicate impingement or capsular tightness.',
        severity: 'severe'
      }
    ],
    retestIntervalDays: 14
  },

  // === 3. THOMAS TEST ===
  {
    id: 'thomas_test',
    name: 'Thomas Test',
    category: 'hip_mobility',
    description: 'Lie on the edge of a table or bed, pull one knee to your chest, and let the other leg hang to assess hip flexor tightness.',
    purpose: 'Specifically isolates hip flexor (iliopsoas and rectus femoris) tightness which contributes to anterior pelvic tilt and low back pain.',
    angles: [
      {
        cameraPosition: 'side_right',
        instruction: 'Lie on a firm surface with your right side facing the camera. Pull your left knee to your chest and let your right leg hang off the edge.',
        measurements: [
          {
            name: 'hip_extension',
            landmarks: [12, 24, 26],
            idealMin: 170,
            idealMax: 190,
            failThreshold: 150,
            label: 'Hip Extension (Hanging Leg)'
          },
          {
            name: 'knee_flexion_hang',
            landmarks: [24, 26, 28],
            idealMin: 75,
            idealMax: 90,
            failThreshold: 110,
            label: 'Knee Angle (Hanging Leg)'
          }
        ]
      },
      {
        cameraPosition: 'side_left',
        instruction: 'Now switch: pull your right knee to your chest and let your left leg hang. Left side faces the camera.',
        measurements: [
          {
            name: 'hip_extension_left',
            landmarks: [11, 23, 25],
            idealMin: 170,
            idealMax: 190,
            failThreshold: 150,
            label: 'L Hip Extension (Hanging Leg)'
          },
          {
            name: 'knee_flexion_hang_left',
            landmarks: [23, 25, 27],
            idealMin: 75,
            idealMax: 90,
            failThreshold: 110,
            label: 'L Knee Angle (Hanging Leg)'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 90, description: 'Thigh drops below horizontal, knee bends to 90° naturally' },
      good: { min: 70, description: 'Thigh reaches horizontal, knee flexion near 90°' },
      fair: { min: 40, description: 'Thigh stays above horizontal, knee may straighten' },
      poor: { min: 0, description: 'Thigh lifts significantly, knee extends — tight hip flexors' }
    },
    weaknessIndicators: [
      {
        condition: 'hip_extension < 160',
        weakness: 'hip_flexor_tightness',
        explanation: 'Thigh cannot reach horizontal indicating tight iliopsoas.',
        severity: 'moderate'
      },
      {
        condition: 'hip_extension < 140',
        weakness: 'hip_flexor_tightness',
        explanation: 'Significant hip flexor shortening — thigh well above horizontal.',
        severity: 'severe'
      },
      {
        condition: 'knee_flexion_hang > 100',
        weakness: 'hip_flexor_tightness',
        explanation: 'Knee extending straight indicates rectus femoris tightness in addition to iliopsoas.',
        severity: 'moderate'
      },
      {
        condition: 'hip_extension_left < 160',
        weakness: 'hip_flexor_tightness',
        explanation: 'Left-side thigh cannot reach horizontal indicating tight iliopsoas.',
        severity: 'moderate'
      }
    ],
    retestIntervalDays: 14
  },

  // === 4. SIT AND REACH ===
  {
    id: 'sit_and_reach',
    name: 'Sit and Reach Test',
    category: 'hip_mobility',
    description: 'Sit on the floor with legs extended straight and reach forward toward your toes as far as possible.',
    purpose: 'Measures hamstring and lower back flexibility, two areas that commonly contribute to low back pain and movement restrictions.',
    angles: [
      {
        cameraPosition: 'side_right',
        instruction: 'Sit on the floor with your right side facing the camera. Legs extended straight, reach forward toward your toes.',
        measurements: [
          {
            name: 'hip_hinge',
            landmarks: [12, 24, 26],
            idealMin: 60,
            idealMax: 80,
            failThreshold: 110,
            label: 'Forward Fold Angle'
          },
          {
            name: 'knee_extension',
            landmarks: [24, 26, 28],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Knee Straightness'
          },
          {
            name: 'reach_distance',
            landmarks: [12, 16, 28],
            idealMin: 10,
            idealMax: 40,
            failThreshold: 70,
            label: 'Reach Relative to Feet'
          }
        ]
      },
      {
        cameraPosition: 'front',
        instruction: 'Face the camera while seated with legs extended. Reach forward toward your toes.',
        measurements: [
          {
            name: 'symmetry_check',
            landmarks: [15, 0, 16],
            idealMin: 160,
            idealMax: 180,
            failThreshold: 140,
            label: 'Arm Reach Symmetry'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 85, description: 'Fingertips reach well past toes, deep forward fold with flat back' },
      good: { min: 65, description: 'Fingertips touch toes, good forward fold' },
      fair: { min: 40, description: 'Fingertips reach ankles/shins, limited fold' },
      poor: { min: 0, description: 'Cannot reach past knees, very tight posterior chain' }
    },
    weaknessIndicators: [
      {
        condition: 'hip_hinge > 100',
        weakness: 'hamstring_tightness',
        explanation: 'Inability to fold forward past 100° at the hips strongly indicates hamstring tightness.',
        severity: 'moderate'
      },
      {
        condition: 'hip_hinge > 120',
        weakness: 'hamstring_tightness',
        explanation: 'Severe limitation in forward fold — very tight hamstrings and/or lower back.',
        severity: 'severe'
      },
      {
        condition: 'knee_extension < 160',
        weakness: 'hamstring_tightness',
        explanation: 'Needing to bend the knees to reach forward indicates hamstring shortening.',
        severity: 'moderate'
      },
      {
        condition: 'hip_hinge > 100',
        weakness: 'lumbar_stiffness',
        explanation: 'Limited forward fold may also indicate stiffness in the lumbar spine.',
        severity: 'mild'
      }
    ],
    retestIntervalDays: 14
  },

  // === 5. SHOULDER INTERNAL/EXTERNAL ROTATION ===
  {
    id: 'shoulder_rotation',
    name: 'Shoulder Internal/External Rotation Test',
    category: 'shoulder_mobility',
    description: 'With arm at 90° abduction and elbow at 90°, rotate the forearm up (external) and down (internal) to measure rotational ROM.',
    purpose: 'Assesses rotator cuff health and glenohumeral joint mobility. Asymmetries or deficits indicate injury risk and movement restrictions.',
    angles: [
      {
        cameraPosition: 'front',
        instruction: 'Face the camera. Raise your right arm to 90° out to the side, bend elbow to 90°. Rotate your forearm up toward the ceiling (external rotation).',
        measurements: [
          {
            name: 'right_shoulder_abduction',
            landmarks: [24, 12, 14],
            idealMin: 85,
            idealMax: 95,
            failThreshold: 70,
            label: 'R Shoulder Abduction'
          },
          {
            name: 'right_elbow_angle',
            landmarks: [12, 14, 16],
            idealMin: 85,
            idealMax: 95,
            failThreshold: 70,
            label: 'R Elbow Angle'
          },
          {
            name: 'right_external_rotation',
            landmarks: [14, 16, 12],
            idealMin: 80,
            idealMax: 100,
            failThreshold: 60,
            label: 'R External Rotation'
          }
        ]
      },
      {
        cameraPosition: 'side_right',
        instruction: 'Turn right side to camera. Keep arm at 90° abduction, elbow at 90°. Now rotate forearm down toward the floor (internal rotation).',
        measurements: [
          {
            name: 'right_internal_rotation',
            landmarks: [12, 14, 16],
            idealMin: 60,
            idealMax: 80,
            failThreshold: 40,
            label: 'R Internal Rotation'
          },
          {
            name: 'shoulder_compensation',
            landmarks: [14, 12, 24],
            idealMin: 80,
            idealMax: 100,
            failThreshold: 65,
            label: 'Shoulder Hiking'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 90, description: 'Full external rotation (90°+) and internal rotation (70°+) with no compensation' },
      good: { min: 70, description: 'External rotation 75-90°, internal rotation 55-70°' },
      fair: { min: 45, description: 'External rotation 60-75°, internal rotation 40-55°' },
      poor: { min: 0, description: 'Significant restriction in one or both directions' }
    },
    weaknessIndicators: [
      {
        condition: 'right_external_rotation < 70',
        weakness: 'shoulder_impingement',
        explanation: 'Limited external rotation is a primary indicator of shoulder impingement risk.',
        severity: 'moderate'
      },
      {
        condition: 'right_internal_rotation < 50',
        weakness: 'poor_scapular_control',
        explanation: 'Limited internal rotation often correlates with poor scapular mechanics.',
        severity: 'moderate'
      },
      {
        condition: 'shoulder_compensation < 70',
        weakness: 'poor_scapular_control',
        explanation: 'Shoulder hiking during rotation indicates poor scapular stabilization.',
        severity: 'mild'
      },
      {
        condition: 'right_external_rotation < 55',
        weakness: 'shoulder_impingement',
        explanation: 'Severely limited external rotation — high risk for shoulder issues.',
        severity: 'severe'
      }
    ],
    retestIntervalDays: 21
  },

  // === 6. ANKLE DORSIFLEXION TEST (KNEE-TO-WALL) ===
  {
    id: 'ankle_dorsiflexion',
    name: 'Ankle Dorsiflexion Test (Knee-to-Wall)',
    category: 'ankle_mobility',
    description: 'In a half-kneeling position, drive your front knee forward over your toes toward the wall while keeping your heel flat on the ground.',
    purpose: 'Measures ankle dorsiflexion which directly impacts squat depth, walking gait, and injury risk. Limited dorsiflexion is one of the most common mobility restrictions.',
    angles: [
      {
        cameraPosition: 'side_right',
        instruction: 'Right side faces camera. Half-kneel with your right foot forward near a wall. Drive your right knee toward the wall keeping your heel down.',
        measurements: [
          {
            name: 'ankle_dorsiflexion_right',
            landmarks: [24, 26, 28],
            idealMin: 35,
            idealMax: 50,
            failThreshold: 25,
            label: 'R Ankle Dorsiflexion'
          },
          {
            name: 'shin_angle',
            landmarks: [26, 28, 32],
            idealMin: 30,
            idealMax: 45,
            failThreshold: 20,
            label: 'Shin Angle'
          }
        ]
      },
      {
        cameraPosition: 'side_left',
        instruction: 'Left side faces camera. Half-kneel with your left foot forward. Drive your left knee toward the wall keeping your heel down.',
        measurements: [
          {
            name: 'ankle_dorsiflexion_left',
            landmarks: [23, 25, 27],
            idealMin: 35,
            idealMax: 50,
            failThreshold: 25,
            label: 'L Ankle Dorsiflexion'
          },
          {
            name: 'shin_angle_left',
            landmarks: [25, 27, 31],
            idealMin: 30,
            idealMax: 45,
            failThreshold: 20,
            label: 'L Shin Angle'
          }
        ]
      },
      {
        cameraPosition: 'front',
        instruction: 'Face the camera while performing the knee-to-wall test to check for knee tracking.',
        measurements: [
          {
            name: 'knee_tracking',
            landmarks: [24, 26, 28],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Knee Tracks Over Toes'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 90, description: 'Knee travels 4+ inches past toes, heel stays flat, no pronation' },
      good: { min: 70, description: 'Knee reaches 2-4 inches past toes with heel down' },
      fair: { min: 40, description: 'Knee barely passes toes, heel may start to lift' },
      poor: { min: 0, description: 'Knee cannot reach toes, or heel lifts significantly' }
    },
    weaknessIndicators: [
      {
        condition: 'ankle_dorsiflexion_right < 30',
        weakness: 'poor_ankle_dorsiflexion',
        explanation: 'Right ankle lacks adequate dorsiflexion — will affect squat depth and running mechanics.',
        severity: 'moderate'
      },
      {
        condition: 'ankle_dorsiflexion_left < 30',
        weakness: 'poor_ankle_dorsiflexion',
        explanation: 'Left ankle lacks adequate dorsiflexion — will affect squat depth and running mechanics.',
        severity: 'moderate'
      },
      {
        condition: 'ankle_dorsiflexion_right < 20',
        weakness: 'poor_ankle_dorsiflexion',
        explanation: 'Severe right ankle restriction — likely soleus/gastrocnemius tightness or joint restriction.',
        severity: 'severe'
      },
      {
        condition: 'ankle_dorsiflexion_left < 20',
        weakness: 'poor_ankle_dorsiflexion',
        explanation: 'Severe left ankle restriction — likely soleus/gastrocnemius tightness or joint restriction.',
        severity: 'severe'
      },
      {
        condition: 'knee_tracking < 160',
        weakness: 'poor_ankle_dorsiflexion',
        explanation: 'Knee deviating inward during dorsiflexion indicates compensatory pronation from limited ankle ROM.',
        severity: 'mild'
      }
    ],
    retestIntervalDays: 14
  },

  // === 7. TRUNK ROTATION TEST ===
  {
    id: 'trunk_rotation',
    name: 'Trunk Rotation Test',
    category: 'spine_mobility',
    description: 'Sit upright with arms crossed over chest and rotate your upper body as far as possible in each direction while keeping hips stationary.',
    purpose: 'Measures thoracic and lumbar rotational mobility essential for sports, daily activities, and spinal health.',
    angles: [
      {
        cameraPosition: 'front',
        instruction: 'Face the camera seated in a chair. Cross arms over your chest. Rotate your torso to the right as far as possible.',
        measurements: [
          {
            name: 'rotation_right',
            landmarks: [11, 12, 24],
            idealMin: 40,
            idealMax: 60,
            failThreshold: 25,
            label: 'Trunk Rotation Right'
          },
          {
            name: 'hip_stability_right',
            landmarks: [23, 24, 26],
            idealMin: 165,
            idealMax: 180,
            failThreshold: 150,
            label: 'Hip Stability (Rotating Right)'
          }
        ]
      },
      {
        cameraPosition: 'front',
        instruction: 'Stay facing the camera. Now rotate your torso to the left as far as possible.',
        measurements: [
          {
            name: 'rotation_left',
            landmarks: [12, 11, 23],
            idealMin: 40,
            idealMax: 60,
            failThreshold: 25,
            label: 'Trunk Rotation Left'
          },
          {
            name: 'hip_stability_left',
            landmarks: [24, 23, 25],
            idealMin: 165,
            idealMax: 180,
            failThreshold: 150,
            label: 'Hip Stability (Rotating Left)'
          }
        ]
      },
      {
        cameraPosition: 'side_right',
        instruction: 'Turn your right side to the camera. Rotate your torso to show thoracic vs lumbar contribution.',
        measurements: [
          {
            name: 'thoracic_contribution',
            landmarks: [14, 12, 24],
            idealMin: 35,
            idealMax: 55,
            failThreshold: 20,
            label: 'Thoracic Rotation Contribution'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 85, description: 'Rotation 50°+ both directions, symmetrical, hips stable' },
      good: { min: 65, description: 'Rotation 40-50° both directions, minor asymmetry' },
      fair: { min: 40, description: 'Rotation 30-40°, some asymmetry or hip movement' },
      poor: { min: 0, description: 'Rotation below 30° or major asymmetry between sides' }
    },
    weaknessIndicators: [
      {
        condition: 'rotation_right < 35',
        weakness: 'thoracic_stiffness',
        explanation: 'Limited right rotation suggests thoracic stiffness or rib cage restriction.',
        severity: 'moderate'
      },
      {
        condition: 'rotation_left < 35',
        weakness: 'thoracic_stiffness',
        explanation: 'Limited left rotation suggests thoracic stiffness or rib cage restriction.',
        severity: 'moderate'
      },
      {
        condition: 'thoracic_contribution < 25',
        weakness: 'thoracic_stiffness',
        explanation: 'Most rotation coming from lumbar spine rather than thoracic — indicates a stiff mid-back.',
        severity: 'moderate'
      },
      {
        condition: 'hip_stability_right < 155',
        weakness: 'lumbar_stiffness',
        explanation: 'Hips moving during rotation indicates the lumbar spine is compensating for thoracic restriction.',
        severity: 'mild'
      },
      {
        condition: 'hip_stability_left < 155',
        weakness: 'lumbar_stiffness',
        explanation: 'Hips moving during rotation indicates the lumbar spine is compensating for thoracic restriction.',
        severity: 'mild'
      }
    ],
    retestIntervalDays: 21
  },

  // === 8. SINGLE LEG BALANCE ===
  {
    id: 'single_leg_balance',
    name: 'Single Leg Balance Test',
    category: 'functional',
    description: 'Stand on one leg with eyes open for 30 seconds, then switch. Observe stability, compensations, and ankle/hip strategy.',
    purpose: 'Assesses proprioception, ankle stability, hip stability, and neuromuscular control — fundamental for injury prevention.',
    angles: [
      {
        cameraPosition: 'front',
        instruction: 'Face the camera. Stand on your right leg, lift left foot off the ground. Hold as still as possible for 30 seconds.',
        measurements: [
          {
            name: 'hip_drop_right_stance',
            landmarks: [23, 24, 26],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Hip Level (R Stance)'
          },
          {
            name: 'trunk_lean_right',
            landmarks: [0, 12, 24],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Trunk Alignment (R Stance)'
          },
          {
            name: 'standing_knee_right',
            landmarks: [24, 26, 28],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Standing Knee Stability'
          }
        ]
      },
      {
        cameraPosition: 'front',
        instruction: 'Now stand on your left leg, lift right foot off the ground. Hold for 30 seconds.',
        measurements: [
          {
            name: 'hip_drop_left_stance',
            landmarks: [24, 23, 25],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Hip Level (L Stance)'
          },
          {
            name: 'trunk_lean_left',
            landmarks: [0, 11, 23],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Trunk Alignment (L Stance)'
          },
          {
            name: 'standing_knee_left',
            landmarks: [23, 25, 27],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Standing Knee Stability'
          }
        ]
      },
      {
        cameraPosition: 'side_right',
        instruction: 'Right side to camera. Stand on right leg to check for forward/backward lean.',
        measurements: [
          {
            name: 'forward_lean',
            landmarks: [12, 24, 28],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'Forward/Backward Lean'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 90, description: 'Holds 30s both legs with minimal sway, level hips, stable trunk' },
      good: { min: 70, description: 'Holds 30s with minor corrections, slight hip drop' },
      fair: { min: 40, description: 'Holds 15-30s, noticeable sway, hip drop, or trunk lean' },
      poor: { min: 0, description: 'Cannot hold 15s, significant compensations, touches down' }
    },
    weaknessIndicators: [
      {
        condition: 'hip_drop_right_stance < 160',
        weakness: 'weak_glutes',
        explanation: 'Contralateral hip drop (Trendelenburg sign) on right stance indicates weak right glute medius.',
        severity: 'moderate'
      },
      {
        condition: 'hip_drop_left_stance < 160',
        weakness: 'weak_glutes',
        explanation: 'Contralateral hip drop on left stance indicates weak left glute medius.',
        severity: 'moderate'
      },
      {
        condition: 'standing_knee_right < 160',
        weakness: 'poor_balance',
        explanation: 'Excessive knee bend during single leg stance indicates poor balance strategy.',
        severity: 'mild'
      },
      {
        condition: 'standing_knee_left < 160',
        weakness: 'poor_balance',
        explanation: 'Excessive knee bend during single leg stance indicates poor balance strategy.',
        severity: 'mild'
      },
      {
        condition: 'trunk_lean_right < 160',
        weakness: 'poor_balance',
        explanation: 'Trunk leaning to maintain balance indicates poor core and hip stability.',
        severity: 'moderate'
      },
      {
        condition: 'trunk_lean_left < 160',
        weakness: 'poor_balance',
        explanation: 'Trunk leaning to maintain balance indicates poor core and hip stability.',
        severity: 'moderate'
      }
    ],
    retestIntervalDays: 7
  },

  // === 9. ACTIVE STRAIGHT LEG RAISE ===
  {
    id: 'active_straight_leg_raise',
    name: 'Active Straight Leg Raise',
    category: 'hip_mobility',
    description: 'Lie on your back and actively raise one straight leg as high as possible while keeping the other leg flat on the floor.',
    purpose: 'Isolates hamstring flexibility from lower back mobility. Also reveals core stability and contralateral hip flexor tightness.',
    angles: [
      {
        cameraPosition: 'side_right',
        instruction: 'Lie on your back with right side facing camera. Raise your right leg as high as possible, keeping it straight and left leg flat on the floor.',
        measurements: [
          {
            name: 'right_leg_raise',
            landmarks: [12, 24, 26],
            idealMin: 70,
            idealMax: 90,
            failThreshold: 50,
            label: 'R Leg Raise Angle'
          },
          {
            name: 'right_knee_straight',
            landmarks: [24, 26, 28],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'R Knee Extension'
          },
          {
            name: 'opposite_leg_flat',
            landmarks: [11, 23, 25],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'L Leg Stays Flat'
          }
        ]
      },
      {
        cameraPosition: 'side_left',
        instruction: 'Turn over so your left side faces the camera. Raise your left leg as high as possible, keeping it straight and right leg flat.',
        measurements: [
          {
            name: 'left_leg_raise',
            landmarks: [11, 23, 25],
            idealMin: 70,
            idealMax: 90,
            failThreshold: 50,
            label: 'L Leg Raise Angle'
          },
          {
            name: 'left_knee_straight',
            landmarks: [23, 25, 27],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'L Knee Extension'
          },
          {
            name: 'opposite_leg_flat_right',
            landmarks: [12, 24, 26],
            idealMin: 170,
            idealMax: 180,
            failThreshold: 155,
            label: 'R Leg Stays Flat'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 90, description: 'Leg raises to 80°+ with knee straight, opposite leg stays flat' },
      good: { min: 70, description: 'Leg raises to 70-80°, knee mostly straight, minimal opposite leg lift' },
      fair: { min: 40, description: 'Leg raises to 50-70°, some knee bend, opposite leg lifts slightly' },
      poor: { min: 0, description: 'Leg below 50°, knee bends significantly, or opposite leg lifts off the floor' }
    },
    weaknessIndicators: [
      {
        condition: 'right_leg_raise < 60',
        weakness: 'hamstring_tightness',
        explanation: 'Right hamstrings limit the active leg raise range.',
        severity: 'moderate'
      },
      {
        condition: 'left_leg_raise < 60',
        weakness: 'hamstring_tightness',
        explanation: 'Left hamstrings limit the active leg raise range.',
        severity: 'moderate'
      },
      {
        condition: 'right_leg_raise < 45',
        weakness: 'hamstring_tightness',
        explanation: 'Severely tight right hamstrings — significant mobility restriction.',
        severity: 'severe'
      },
      {
        condition: 'left_leg_raise < 45',
        weakness: 'hamstring_tightness',
        explanation: 'Severely tight left hamstrings — significant mobility restriction.',
        severity: 'severe'
      },
      {
        condition: 'opposite_leg_flat < 160',
        weakness: 'hip_flexor_tightness',
        explanation: 'Opposite leg lifting off the floor indicates contralateral hip flexor tightness.',
        severity: 'moderate'
      },
      {
        condition: 'opposite_leg_flat_right < 160',
        weakness: 'hip_flexor_tightness',
        explanation: 'Opposite leg lifting off the floor indicates contralateral hip flexor tightness.',
        severity: 'moderate'
      }
    ],
    retestIntervalDays: 14
  },

  // === 10. APLEY SCRATCH TEST ===
  {
    id: 'apley_scratch',
    name: 'Apley Scratch Test',
    category: 'shoulder_mobility',
    description: 'Reach one arm over your shoulder and the other behind your back, trying to touch fingers. Tests combined shoulder flexion/external rotation and extension/internal rotation.',
    purpose: 'Comprehensive shoulder mobility test that reveals restrictions in overhead reaching and behind-the-back movements, common in desk workers.',
    angles: [
      {
        cameraPosition: 'back',
        instruction: 'Turn your back to the camera. Reach your right arm over your right shoulder and left arm behind your lower back. Try to touch your fingers together.',
        measurements: [
          {
            name: 'right_over_gap',
            landmarks: [12, 16, 15],
            idealMin: 5,
            idealMax: 30,
            failThreshold: 60,
            label: 'Finger Gap (R Over)'
          },
          {
            name: 'right_shoulder_ext_rot',
            landmarks: [24, 12, 16],
            idealMin: 40,
            idealMax: 70,
            failThreshold: 90,
            label: 'R Shoulder Position (Over)'
          }
        ]
      },
      {
        cameraPosition: 'back',
        instruction: 'Now switch: left arm over your left shoulder, right arm behind your lower back. Try to touch fingers.',
        measurements: [
          {
            name: 'left_over_gap',
            landmarks: [11, 15, 16],
            idealMin: 5,
            idealMax: 30,
            failThreshold: 60,
            label: 'Finger Gap (L Over)'
          },
          {
            name: 'left_shoulder_ext_rot',
            landmarks: [23, 11, 15],
            idealMin: 40,
            idealMax: 70,
            failThreshold: 90,
            label: 'L Shoulder Position (Over)'
          }
        ]
      },
      {
        cameraPosition: 'side_right',
        instruction: 'Right side to camera. Perform the test with right arm over to see the reaching angle from the side.',
        measurements: [
          {
            name: 'overhead_reach_angle',
            landmarks: [24, 12, 14],
            idealMin: 150,
            idealMax: 180,
            failThreshold: 120,
            label: 'Overhead Reach Angle'
          },
          {
            name: 'behind_back_reach',
            landmarks: [23, 11, 13],
            idealMin: 30,
            idealMax: 60,
            failThreshold: 15,
            label: 'Behind Back Reach'
          }
        ]
      }
    ],
    scoringCriteria: {
      excellent: { min: 90, description: 'Fingers overlap or touch on both sides' },
      good: { min: 70, description: 'Fingers within 2 inches on both sides' },
      fair: { min: 40, description: 'Fingers 2-6 inches apart, may differ between sides' },
      poor: { min: 0, description: 'Fingers more than 6 inches apart or major asymmetry' }
    },
    weaknessIndicators: [
      {
        condition: 'right_over_gap > 50',
        weakness: 'limited_shoulder_flexion',
        explanation: 'Large gap with right arm over indicates restricted shoulder flexion and external rotation.',
        severity: 'moderate'
      },
      {
        condition: 'left_over_gap > 50',
        weakness: 'limited_shoulder_flexion',
        explanation: 'Large gap with left arm over indicates restricted shoulder flexion and external rotation.',
        severity: 'moderate'
      },
      {
        condition: 'behind_back_reach < 20',
        weakness: 'shoulder_impingement',
        explanation: 'Inability to reach behind the back indicates internal rotation deficit.',
        severity: 'moderate'
      },
      {
        condition: 'overhead_reach_angle < 130',
        weakness: 'limited_shoulder_flexion',
        explanation: 'Poor overhead reach from the side view confirms shoulder flexion limitation.',
        severity: 'severe'
      },
      {
        condition: 'right_shoulder_ext_rot > 80',
        weakness: 'poor_scapular_control',
        explanation: 'Excessive shoulder compensation during the test indicates scapular dyskinesis.',
        severity: 'mild'
      },
      {
        condition: 'left_shoulder_ext_rot > 80',
        weakness: 'poor_scapular_control',
        explanation: 'Excessive shoulder compensation during the test indicates scapular dyskinesis.',
        severity: 'mild'
      }
    ],
    retestIntervalDays: 21
  }
];


// --- Utility Functions ---

export function getAssessmentById(id) {
  return assessments.find(a => a.id === id);
}

export function getAssessmentsByCategory(category) {
  return assessments.filter(a => a.category === category);
}

/**
 * Score a single measurement value against its ideal range.
 * Returns 0-100 where 100 = perfectly within ideal range.
 */
export function scoreAssessmentAngle(measurement, value) {
  if (value === null || value === undefined) return 0;

  const { idealMin, idealMax, failThreshold } = measurement;
  const idealMid = (idealMin + idealMax) / 2;

  // Perfectly within ideal range
  if (value >= idealMin && value <= idealMax) {
    // Score 85-100 based on how centered within ideal range
    const distFromCenter = Math.abs(value - idealMid);
    const halfRange = (idealMax - idealMin) / 2;
    const centeredness = 1 - (distFromCenter / halfRange);
    return Math.round(85 + (centeredness * 15));
  }

  // Outside ideal range — calculate how far toward the fail threshold
  // Determine whether fail is below ideal or above ideal
  const failIsBelowIdeal = failThreshold < idealMin;

  if (failIsBelowIdeal) {
    // Measurement where lower = worse (e.g., dorsiflexion angle)
    if (value < idealMin) {
      if (value <= failThreshold) return 0;
      const range = idealMin - failThreshold;
      const distance = idealMin - value;
      return Math.round(85 * (1 - distance / range));
    } else {
      // Above ideal max — still decent but not perfect
      const overshoot = value - idealMax;
      return Math.max(60, Math.round(85 - overshoot * 2));
    }
  } else {
    // Measurement where higher = worse (e.g., hip_hinge in sit-and-reach where high means limited)
    if (value > idealMax) {
      if (value >= failThreshold) return 0;
      const range = failThreshold - idealMax;
      const distance = value - idealMax;
      return Math.round(85 * (1 - distance / range));
    } else {
      // Below ideal min — still decent
      const undershoot = idealMin - value;
      return Math.max(60, Math.round(85 - undershoot * 2));
    }
  }
}

/**
 * Identify weaknesses based on test results.
 * measuredAngles = { measurementName: value, ... }
 * Returns array of { weakness, explanation, severity, condition }
 */
export function identifyWeaknesses(testId, measuredAngles) {
  const assessment = getAssessmentById(testId);
  if (!assessment) return [];

  const identified = [];

  for (const indicator of assessment.weaknessIndicators) {
    // Parse condition like "hip_flexion > 110" or "ankle_dorsiflexion < 20"
    const match = indicator.condition.match(/^(\w+)\s*([<>]=?)\s*(\d+)$/);
    if (!match) continue;

    const [, measurementName, operator, threshold] = match;
    const value = measuredAngles[measurementName];
    if (value === null || value === undefined) continue;

    const thresholdNum = parseFloat(threshold);
    let triggered = false;

    switch (operator) {
      case '<': triggered = value < thresholdNum; break;
      case '>': triggered = value > thresholdNum; break;
      case '<=': triggered = value <= thresholdNum; break;
      case '>=': triggered = value >= thresholdNum; break;
    }

    if (triggered) {
      identified.push({
        weakness: indicator.weakness,
        explanation: indicator.explanation,
        severity: indicator.severity,
        condition: indicator.condition,
        measuredValue: value
      });
    }
  }

  // De-duplicate by weakness ID, keeping the most severe
  const severityOrder = { severe: 3, moderate: 2, mild: 1 };
  const byWeakness = {};
  for (const item of identified) {
    const existing = byWeakness[item.weakness];
    if (!existing || severityOrder[item.severity] > severityOrder[existing.severity]) {
      byWeakness[item.weakness] = item;
    }
  }

  return Object.values(byWeakness);
}

/**
 * Given completed assessment results, determine which tests are due for retest.
 * completedAssessments = [ { assessmentId, date (ISO string), ... }, ... ]
 * Returns array of { assessment, lastTaken, daysSince, dueIn, isDue }
 */
export function getRetestSchedule(completedAssessments) {
  const now = new Date();
  const schedule = [];

  for (const assessment of assessments) {
    // Find the most recent result for this assessment
    const results = completedAssessments
      .filter(r => r.assessmentId === assessment.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    const lastResult = results[0] || null;

    if (!lastResult) {
      schedule.push({
        assessment,
        lastTaken: null,
        daysSince: null,
        dueIn: 0,
        isDue: true
      });
      continue;
    }

    const lastDate = new Date(lastResult.date);
    const daysSince = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24));
    const dueIn = Math.max(0, assessment.retestIntervalDays - daysSince);

    schedule.push({
      assessment,
      lastTaken: lastResult.date,
      daysSince,
      dueIn,
      isDue: dueIn === 0
    });
  }

  // Sort: due tests first, then by soonest due
  schedule.sort((a, b) => {
    if (a.isDue && !b.isDue) return -1;
    if (!a.isDue && b.isDue) return 1;
    return a.dueIn - b.dueIn;
  });

  return schedule;
}
