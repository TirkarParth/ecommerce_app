/** Return true when either player has won the game. */
export function isGameWon(playerOnePoints: number, playerTwoPoints: number): boolean {
  if (playerOnePoints >= 4 && playerOnePoints - playerTwoPoints >= 2) {
    return true;
  } else if (playerTwoPoints >= 4 && playerTwoPoints - playerOnePoints >= 2) {
    return true;
  } else {
    return false;
  }
}
