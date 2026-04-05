let poseLandmarker = null;
let lastVideoTime = -1;

const POSE_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8],
  [9, 10], [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28],
  [27, 29], [28, 30], [29, 31], [30, 32], [15, 17], [16, 18],
  [15, 19], [16, 20], [15, 21], [16, 22], [17, 19], [18, 20]
];

export async function initPose() {
  const { PoseLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');

  const vision = await FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
  );

  poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
      delegate: 'GPU'
    },
    runningMode: 'VIDEO',
    numPoses: 1
  });

  return poseLandmarker;
}

export function detectPose(video) {
  if (!poseLandmarker || !video || video.readyState < 2) return null;

  const timestamp = performance.now();
  if (timestamp === lastVideoTime) return null;
  lastVideoTime = timestamp;

  try {
    const result = poseLandmarker.detectForVideo(video, timestamp);
    return result?.landmarks?.[0] || null;
  } catch {
    return null;
  }
}

export function getAngle(landmarks, a, b, c) {
  if (!landmarks || !landmarks[a] || !landmarks[b] || !landmarks[c]) return null;

  const pointA = landmarks[a];
  const pointB = landmarks[b];
  const pointC = landmarks[c];

  const radians = Math.atan2(pointC.y - pointB.y, pointC.x - pointB.x) -
                  Math.atan2(pointA.y - pointB.y, pointA.x - pointB.x);

  let degrees = Math.abs(radians * (180 / Math.PI));
  if (degrees > 180) degrees = 360 - degrees;

  return Math.round(degrees);
}

export function drawSkeleton(ctx, landmarks, canvasWidth, canvasHeight, angleTargets = {}, measuredAngles = {}) {
  if (!landmarks) return;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  // Draw connections
  for (const [startIdx, endIdx] of POSE_CONNECTIONS) {
    const start = landmarks[startIdx];
    const end = landmarks[endIdx];
    if (!start || !end) continue;
    if (start.visibility < 0.5 || end.visibility < 0.5) continue;

    const sx = start.x * canvasWidth;
    const sy = start.y * canvasHeight;
    const ex = end.x * canvasWidth;
    const ey = end.y * canvasHeight;

    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.strokeStyle = 'rgba(108, 92, 231, 0.8)';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#6c5ce7';
    ctx.shadowBlur = 8;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  // Determine which landmarks are part of target angles and their quality
  const landmarkColors = {};
  for (const [angleName, target] of Object.entries(angleTargets)) {
    const measured = measuredAngles[angleName];
    if (measured === null || measured === undefined) continue;

    const midpoint = (target.min + target.max) / 2;
    const rangeSize = target.max - target.min;
    const deviation = Math.abs(measured - midpoint);
    const quality = Math.max(0, 1 - (deviation / (rangeSize)));

    let color;
    if (quality > 0.7) color = '#00e676';
    else if (quality > 0.4) color = '#ffd600';
    else color = '#ff1744';

    for (const idx of target.landmarks) {
      landmarkColors[idx] = color;
    }
  }

  // Draw landmarks
  for (let i = 0; i < landmarks.length; i++) {
    const lm = landmarks[i];
    if (!lm || lm.visibility < 0.5) continue;

    const x = lm.x * canvasWidth;
    const y = lm.y * canvasHeight;
    const color = landmarkColors[i] || '#6c5ce7';
    const radius = landmarkColors[i] ? 7 : 5;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = landmarkColors[i] ? 12 : 6;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // Draw angle labels
  for (const [angleName, target] of Object.entries(angleTargets)) {
    const measured = measuredAngles[angleName];
    if (measured === null || measured === undefined) continue;

    const jointIdx = target.landmarks[1]; // middle landmark is the joint
    const joint = landmarks[jointIdx];
    if (!joint || joint.visibility < 0.5) continue;

    const x = joint.x * canvasWidth;
    const y = joint.y * canvasHeight;

    const midpoint = (target.min + target.max) / 2;
    const rangeSize = target.max - target.min;
    const deviation = Math.abs(measured - midpoint);
    const quality = Math.max(0, 1 - (deviation / rangeSize));

    let color;
    if (quality > 0.7) color = '#00e676';
    else if (quality > 0.4) color = '#ffd600';
    else color = '#ff1744';

    // Background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    const text = `${target.label}: ${measured}°`;
    ctx.font = 'bold 13px Inter, sans-serif';
    const textWidth = ctx.measureText(text).width;
    ctx.fillRect(x + 12, y - 10, textWidth + 10, 22);

    // Text
    ctx.fillStyle = color;
    ctx.fillText(text, x + 17, y + 5);
  }
}

export function evaluateFormCues(formCues, measuredAngles) {
  const messages = [];

  for (const cue of formCues) {
    // Parse condition like "angle_name < 120" or "angle_name > 160"
    const match = cue.condition.match(/^(\w+)\s*([<>]=?)\s*(\d+)$/);
    if (!match) continue;

    const [, angleName, operator, threshold] = match;
    const value = measuredAngles[angleName];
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
      messages.push(cue.message);
    }
  }

  return messages;
}

export function isInitialized() {
  return poseLandmarker !== null;
}
