import { getWinner } from "./getWinner";

/** Return true when either player has won the game. */
export function isGameWon(playerOnePoints: number, playerTwoPoints: number): boolean {
  const winner = getWinner(playerOnePoints, playerTwoPoints);

  if (winner === null) {
    return false;
  } else {
    return true;
  }
}
