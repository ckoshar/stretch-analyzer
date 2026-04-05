import { getStretchById } from './stretches';

export function calculateMobilityScore(sessionResults) {
  if (!sessionResults || sessionResults.length === 0) return 0;

  let totalAchievement = 0;
  let count = 0;

  for (const result of sessionResults) {
    const stretch = getStretchById(result.stretchId);
    if (!stretch) continue;

    for (const [angleName, value] of Object.entries(result.bestAngles || {})) {
      const target = stretch.targetAngles[angleName];
      if (!target) continue;

      const achievement = (value - target.min) / (target.max - target.min);
      totalAchievement += Math.max(0, Math.min(1, achievement));
      count++;
    }
  }

  return count > 0 ? Math.round((totalAchievement / count) * 100) : 0;
}

export function getFormQuality(measuredAngle, minTarget, maxTarget) {
  const midpoint = (minTarget + maxTarget) / 2;
  const rangeSize = maxTarget - minTarget;
  const deviation = Math.abs(measuredAngle - midpoint);
  const maxDeviation = rangeSize / 2;
  const quality = Math.max(0, 1 - (deviation / (maxDeviation * 2)));
  return quality;
}

export function getFormColor(quality) {
  if (quality > 0.8) return 'green';
  if (quality > 0.5) return 'yellow';
  return 'red';
}

export function getROMTrends(sessions, stretchId, angleName, limit = 30) {
  const dataPoints = [];

  for (const session of sessions) {
    for (const result of session.results || []) {
      if (result.stretchId === stretchId && result.bestAngles && result.bestAngles[angleName] !== undefined) {
        dataPoints.push({
          date: session.date,
          value: result.bestAngles[angleName],
          side: result.side
        });
      }
    }
  }

  return dataPoints.slice(-limit);
}

export function getAsymmetry(sessions, stretchId, angleName) {
  let leftTotal = 0, rightTotal = 0, leftCount = 0, rightCount = 0;

  for (const session of sessions.slice(-10)) {
    for (const result of session.results || []) {
      if (result.stretchId === stretchId && result.bestAngles && result.bestAngles[angleName] !== undefined) {
        if (result.side === 'left') {
          leftTotal += result.bestAngles[angleName];
          leftCount++;
        } else if (result.side === 'right') {
          rightTotal += result.bestAngles[angleName];
          rightCount++;
        }
      }
    }
  }

  const leftAvg = leftCount > 0 ? leftTotal / leftCount : 0;
  const rightAvg = rightCount > 0 ? rightTotal / rightCount : 0;

  return { left: Math.round(leftAvg), right: Math.round(rightAvg), diff: Math.abs(Math.round(leftAvg - rightAvg)) };
}

export function getMobilityScoreTrend(sessions, limit = 30) {
  return sessions.slice(-limit).map(s => ({
    date: s.date,
    score: s.mobilityScore || 0
  }));
}

export function getPersonalBests(sessions) {
  const bests = {};

  for (const session of sessions) {
    for (const result of session.results || []) {
      for (const [angleName, value] of Object.entries(result.bestAngles || {})) {
        const key = `${result.stretchId}_${angleName}_${result.side}`;
        if (!bests[key] || value > bests[key].value) {
          bests[key] = {
            stretchId: result.stretchId,
            angleName,
            side: result.side,
            value,
            date: session.date
          };
        }
      }
    }
  }

  return Object.values(bests);
}

export function getRegionProgress(sessions, region) {
  const recentScores = [];

  for (const session of sessions.slice(-10)) {
    for (const result of session.results || []) {
      const stretch = getStretchById(result.stretchId);
      if (stretch && stretch.region === region) {
        recentScores.push(result.avgFormScore || 0);
      }
    }
  }

  return recentScores.length > 0
    ? Math.round((recentScores.reduce((a, b) => a + b, 0) / recentScores.length) * 100)
    : 0;
}

export function suggestProgression(stretchId, recentResults) {
  const stretch = getStretchById(stretchId);
  if (!stretch || !recentResults || recentResults.length < 3) return null;

  for (const [angleName, target] of Object.entries(stretch.targetAngles)) {
    const recentValues = recentResults
      .filter(r => r.bestAngles && r.bestAngles[angleName] !== undefined)
      .map(r => r.bestAngles[angleName]);

    if (recentValues.length < 3) continue;

    const avg = recentValues.reduce((a, b) => a + b, 0) / recentValues.length;
    const upperThreshold = target.max - (target.max - target.min) * 0.1;
    const lowerThreshold = target.min + (target.max - target.min) * 0.1;

    if (avg >= upperThreshold) {
      return { type: 'progress', message: `Great progress! Consider a harder variation of ${stretch.name}.` };
    }
    if (avg <= lowerThreshold) {
      return { type: 'regress', message: `Try an easier variation of ${stretch.name} to build up gradually.` };
    }
  }

  return null;
}
