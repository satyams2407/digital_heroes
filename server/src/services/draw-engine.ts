import { draws, getSubscriberSnapshot, scores } from "./mock-db";
import { DrawMode } from "../types/domain";

function uniqueSorted(values: number[]) {
  return [...new Set(values)].sort((left, right) => left - right);
}

function randomNumbers() {
  const pool = new Set<number>();
  while (pool.size < 5) {
    pool.add(Math.floor(Math.random() * 45) + 1);
  }
  return uniqueSorted([...pool]);
}

function algorithmicNumbers() {
  const frequency = new Map<number, number>();

  for (const score of scores) {
    frequency.set(score.scoreValue, (frequency.get(score.scoreValue) ?? 0) + 1);
  }

  const ranked = [...frequency.entries()]
    .sort((left, right) => right[1] - left[1] || left[0] - right[0])
    .map(([scoreValue]) => scoreValue);

  const selected = ranked.slice(0, 5);

  for (let value = 1; selected.length < 5 && value <= 45; value += 1) {
    if (!selected.includes(value)) {
      selected.push(value);
    }
  }

  return uniqueSorted(selected);
}

export function buildWinningNumbers(mode: DrawMode) {
  return mode === "algorithmic" ? algorithmicNumbers() : randomNumbers();
}

export function simulateDraw(mode: DrawMode) {
  const winningNumbers = buildWinningNumbers(mode);
  const participants = new Set(scores.map((score) => score.userId));
  const tierCounts = { 3: 0, 4: 0, 5: 0 };

  for (const userId of participants) {
    const snapshot = getSubscriberSnapshot(userId);
    const latestScores = snapshot.scores.slice(0, 5).map((entry) => entry.scoreValue);
    const matchCount = latestScores.filter((value) => winningNumbers.includes(value)).length;

    if (matchCount >= 3 && matchCount <= 5) {
      tierCounts[matchCount as 3 | 4 | 5] += 1;
    }
  }

  return {
    mode,
    winningNumbers,
    projectedWinners: tierCounts,
    isRollover: tierCounts[5] === 0
  };
}

export function publishDraw(mode: DrawMode) {
  const simulation = simulateDraw(mode);
  const monthKey = new Date().toISOString().slice(0, 7);
  const draw = {
    id: `draw-${draws.length + 1}`,
    monthKey,
    mode,
    winningNumbers: simulation.winningNumbers,
    published: true,
    isRollover: simulation.isRollover
  };

  draws.unshift(draw);

  return {
    draw,
    simulation
  };
}