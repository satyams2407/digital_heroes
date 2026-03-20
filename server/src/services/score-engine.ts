import { randomUUID } from "crypto";
import { scores } from "./mock-db";
import { Score } from "../types/domain";

export function getLatestScores(userId: string) {
  return scores
    .filter((score) => score.userId === userId)
    .sort((left, right) => right.playedAt.localeCompare(left.playedAt));
}

export function addRollingScore(input: {
  userId: string;
  scoreValue: number;
  playedAt: string;
}) {
  const nextScore: Score = {
    id: randomUUID(),
    userId: input.userId,
    scoreValue: input.scoreValue,
    playedAt: input.playedAt
  };

  scores.push(nextScore);

  const latest = getLatestScores(input.userId);
  const keepIds = new Set(latest.slice(0, 5).map((score) => score.id));

  for (let index = scores.length - 1; index >= 0; index -= 1) {
    const candidate = scores[index];
    if (candidate.userId === input.userId && !keepIds.has(candidate.id)) {
      scores.splice(index, 1);
    }
  }

  return getLatestScores(input.userId);
}