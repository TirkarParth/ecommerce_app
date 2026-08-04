import { pointToTennisLabel } from "./tennisLabels";

/** Format a simple score before deuce, e.g. "fifteen - love". */
export function formatSimpleScore(playerOnePoints: number, playerTwoPoints: number): string {
  const left = pointToTennisLabel(playerOnePoints);
  const right = pointToTennisLabel(playerTwoPoints);
  return `${left} - ${right}`;
}
