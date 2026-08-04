import { formatSimpleScore } from "./formatSimpleScore";
import { getAdvantagePlayer } from "./getAdvantagePlayer";
import { isDeuce } from "./isDeuce";
import { isGameWon } from "./isGameWon";

/** Build the tennis call shown on the scoreboard. */
export function formatTennisScore(playerOnePoints: number, playerTwoPoints: number): string {
  if (isGameWon(playerOnePoints, playerTwoPoints)) {
    if (playerOnePoints > playerTwoPoints) {
      return "Player 1 wins";
    } else {
      return "Player 2 wins";
    }
  } else if (isDeuce(playerOnePoints, playerTwoPoints)) {
    return "deuce";
  } else {
    const advantagePlayer = getAdvantagePlayer(playerOnePoints, playerTwoPoints);

    if (advantagePlayer === "Player 1") {
      return "Advantage Player 1";
    } else if (advantagePlayer === "Player 2") {
      return "Advantage Player 2";
    } else {
      return formatSimpleScore(playerOnePoints, playerTwoPoints);
    }
  }
}
