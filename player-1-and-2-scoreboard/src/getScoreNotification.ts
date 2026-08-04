import { getAdvantagePlayer } from "./getAdvantagePlayer";
import { getWinner } from "./getWinner";
import { isDeuce } from "./isDeuce";

/** Build the notification message under the scoreboard. */
export function getScoreNotification(playerOnePoints: number, playerTwoPoints: number): string {
  const winner = getWinner(playerOnePoints, playerTwoPoints);

  if (winner === "Player 1") {
    return "Game over — Player 1 wins the game.";
  } else if (winner === "Player 2") {
    return "Game over — Player 2 wins the game.";
  } else if (isDeuce(playerOnePoints, playerTwoPoints)) {
    return "Deuce — next point is advantage.";
  } else {
    const advantagePlayer = getAdvantagePlayer(playerOnePoints, playerTwoPoints);

    if (advantagePlayer === "Player 1") {
      return "Advantage to Player 1 — one more point to win.";
    } else if (advantagePlayer === "Player 2") {
      return "Advantage to Player 2 — one more point to win.";
    } else if (playerOnePoints === 0 && playerTwoPoints === 0) {
      return "Love all — press a button to start the game.";
    } else if (playerOnePoints > playerTwoPoints) {
      return "Player 1 is ahead.";
    } else if (playerTwoPoints > playerOnePoints) {
      return "Player 2 is ahead.";
    } else {
      return "Scores are level.";
    }
  }
}
