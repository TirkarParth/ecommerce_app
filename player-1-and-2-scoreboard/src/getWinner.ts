/** Return the winning player name, or null if the game is still open. */
export function getWinner(
  playerOnePoints: number,
  playerTwoPoints: number
): "Player 1" | "Player 2" | null {
  if (playerOnePoints >= 4 && playerOnePoints - playerTwoPoints >= 2) {
    return "Player 1";
  } else if (playerTwoPoints >= 4 && playerTwoPoints - playerOnePoints >= 2) {
    return "Player 2";
  } else {
    return null;
  }
}
