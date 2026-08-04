/** Return true when both players are at forty and tied (deuce). */
export function isDeuce(playerOnePoints: number, playerTwoPoints: number): boolean {
  if (playerOnePoints >= 3 && playerTwoPoints >= 3 && playerOnePoints === playerTwoPoints) {
    return true;
  } else {
    return false;
  }
}
