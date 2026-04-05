export const routines = [
  {
    id: "morning_mobility",
    name: "Morning Mobility",
    description: "Wake up your body with gentle mobility work targeting all major joints. Perfect for starting the day feeling loose and energized.",
    duration: 15,
    goal: "mobility",
    targetRegions: ["neck", "shoulders", "upper_back", "hips", "ankles_wrists"],
    sequence: [
      { stretchId: "neck_rotations", duration: 20, restAfter: 5 },
      { stretchId: "chin_tuck", duration: 20, restAfter: 5 },
      { stretchId: "shoulder_dislocates", duration: 30, restAfter: 5 },
      { stretchId: "cat_cow", duration: 30, restAfter: 5 },
      { stretchId: "thoracic_rotation", duration: 25, restAfter: 5 },
      { stretchId: "hip_cars", duration: 30, restAfter: 5 },
      { stretchId: "hip_flexor_lunge", duration: 30, restAfter: 5 },
      { stretchId: "ankle_cars", duration: 25, restAfter: 5 },
      { stretchId: "worlds_greatest_stretch", duration: 30, restAfter: 5 },
      { stretchId: "inchworms", duration: 30, restAfter: 0 }
    ]
  },
  {
    id: "desk_worker_reset",
    name: "Desk Worker Reset",
    description: "Undo the damage of sitting all day. Targets tight hip flexors, rounded shoulders, and stiff neck.",
    duration: 10,
    goal: "joint_pain_relief",
    targetRegions: ["neck", "shoulders", "upper_back", "lower_back", "hips"],
    sequence: [
      { stretchId: "chin_tuck", duration: 20, restAfter: 5 },
      { stretchId: "lateral_neck_stretch", duration: 20, restAfter: 5 },
      { stretchId: "doorway_stretch", duration: 30, restAfter: 5 },
      { stretchId: "thoracic_rotation", duration: 25, restAfter: 5 },
      { stretchId: "cat_cow", duration: 30, restAfter: 5 },
      { stretchId: "hip_flexor_lunge", duration: 30, restAfter: 5 },
      { stretchId: "seated_spinal_twist", duration: 25, restAfter: 5 },
      { stretchId: "wrist_flexor_stretch", duration: 20, restAfter: 0 }
    ]
  },
  {
    id: "hip_back_pain_relief",
    name: "Hip & Back Pain Relief",
    description: "Targeted relief for hip and lower back pain. Gentle stretches to decompress the spine and open tight hips.",
    duration: 20,
    goal: "joint_pain_relief",
    targetRegions: ["lower_back", "hips", "knees"],
    sequence: [
      { stretchId: "pelvic_tilts", duration: 25, restAfter: 5 },
      { stretchId: "knee_to_chest", duration: 25, restAfter: 5 },
      { stretchId: "childs_pose", duration: 30, restAfter: 5 },
      { stretchId: "cat_cow", duration: 30, restAfter: 5 },
      { stretchId: "hip_flexor_lunge", duration: 30, restAfter: 5 },
      { stretchId: "pigeon_pose", duration: 30, restAfter: 5 },
      { stretchId: "ninety_ninety", duration: 30, restAfter: 5 },
      { stretchId: "frog_stretch", duration: 30, restAfter: 5 },
      { stretchId: "seated_spinal_twist", duration: 25, restAfter: 5 },
      { stretchId: "hamstring_stretch", duration: 25, restAfter: 5 },
      { stretchId: "quad_stretch", duration: 25, restAfter: 5 },
      { stretchId: "childs_pose", duration: 30, restAfter: 0 }
    ]
  },
  {
    id: "full_body_flexibility",
    name: "Full Body Flexibility",
    description: "A comprehensive flexibility session hitting every major muscle group. Best done when muscles are warm.",
    duration: 30,
    goal: "flexibility",
    targetRegions: ["neck", "shoulders", "upper_back", "lower_back", "hips", "knees", "ankles_wrists"],
    sequence: [
      { stretchId: "neck_rotations", duration: 20, restAfter: 5 },
      { stretchId: "lateral_neck_stretch", duration: 20, restAfter: 5 },
      { stretchId: "cross_body_shoulder_stretch", duration: 25, restAfter: 5 },
      { stretchId: "doorway_stretch", duration: 30, restAfter: 5 },
      { stretchId: "shoulder_dislocates", duration: 30, restAfter: 5 },
      { stretchId: "thread_the_needle", duration: 25, restAfter: 5 },
      { stretchId: "cat_cow", duration: 30, restAfter: 5 },
      { stretchId: "childs_pose", duration: 30, restAfter: 5 },
      { stretchId: "seated_spinal_twist", duration: 25, restAfter: 5 },
      { stretchId: "hip_flexor_lunge", duration: 30, restAfter: 5 },
      { stretchId: "pigeon_pose", duration: 30, restAfter: 5 },
      { stretchId: "ninety_ninety", duration: 30, restAfter: 5 },
      { stretchId: "frog_stretch", duration: 30, restAfter: 5 },
      { stretchId: "hamstring_stretch", duration: 25, restAfter: 5 },
      { stretchId: "quad_stretch", duration: 25, restAfter: 5 },
      { stretchId: "calf_stretch", duration: 25, restAfter: 5 },
      { stretchId: "wrist_flexor_stretch", duration: 20, restAfter: 5 },
      { stretchId: "ankle_cars", duration: 25, restAfter: 0 }
    ]
  },
  {
    id: "pre_workout_warmup",
    name: "Pre-Workout Warm-Up",
    description: "Dynamic mobility drills to prepare your body for exercise. Activates muscles and increases range of motion.",
    duration: 10,
    goal: "mobility",
    targetRegions: ["shoulders", "hips", "knees", "full_body"],
    sequence: [
      { stretchId: "inchworms", duration: 30, restAfter: 5 },
      { stretchId: "hip_cars", duration: 30, restAfter: 5 },
      { stretchId: "worlds_greatest_stretch", duration: 30, restAfter: 5 },
      { stretchId: "wall_slides", duration: 30, restAfter: 5 },
      { stretchId: "hip_flexor_lunge", duration: 25, restAfter: 5 },
      { stretchId: "calf_raises", duration: 25, restAfter: 5 },
      { stretchId: "thoracic_rotation", duration: 25, restAfter: 0 }
    ]
  },
  {
    id: "post_workout_cooldown",
    name: "Post-Workout Cool-Down",
    description: "Gentle static stretches to aid recovery, reduce soreness, and improve flexibility while muscles are warm.",
    duration: 15,
    goal: "flexibility",
    targetRegions: ["shoulders", "upper_back", "lower_back", "hips", "knees"],
    sequence: [
      { stretchId: "childs_pose", duration: 30, restAfter: 5 },
      { stretchId: "cat_cow", duration: 30, restAfter: 5 },
      { stretchId: "cross_body_shoulder_stretch", duration: 25, restAfter: 5 },
      { stretchId: "pigeon_pose", duration: 30, restAfter: 5 },
      { stretchId: "hip_flexor_lunge", duration: 30, restAfter: 5 },
      { stretchId: "hamstring_stretch", duration: 25, restAfter: 5 },
      { stretchId: "quad_stretch", duration: 25, restAfter: 5 },
      { stretchId: "seated_spinal_twist", duration: 25, restAfter: 5 },
      { stretchId: "calf_stretch", duration: 25, restAfter: 5 },
      { stretchId: "childs_pose", duration: 30, restAfter: 0 }
    ]
  }
];

export function getRoutineById(id) {
  return routines.find(r => r.id === id);
}
