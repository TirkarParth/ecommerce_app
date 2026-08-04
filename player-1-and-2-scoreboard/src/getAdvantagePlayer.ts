/** Return which player has advantage after deuce, or null if neither. */
export function getAdvantagePlayer(
  playerOnePoints: number,
  playerTwoPoints: number
): "Player 1" | "Player 2" | null {
  if (playerOnePoints >= 3 && playerTwoPoints >= 3) {
    if (playerOnePoints === playerTwoPoints + 1) {
      return "Player 1";
    } else if (playerTwoPoints === playerOnePoints + 1) {
      return "Player 2";
    } else {
      return null;
    }
  } else {
    return null;
  }
}
