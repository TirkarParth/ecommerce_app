import { formatSimpleScore } from "./formatSimpleScore";
import { getAdvantagePlayer } from "./getAdvantagePlayer";
import { getWinner } from "./getWinner";
import { isDeuce } from "./isDeuce";

/** Build the tennis call shown on the scoreboard. */
export function formatTennisScore(playerOnePoints: number, playerTwoPoints: number): string {
  const winner = getWinner(playerOnePoints, playerTwoPoints);

  if (winner === "Player 1") {
    return "Player 1 wins";
  } else if (winner === "Player 2") {
    return "Player 2 wins";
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
