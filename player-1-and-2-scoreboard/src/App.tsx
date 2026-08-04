import { useState } from "react";
import { formatTennisScore } from "./formatTennisScore";
import { getScoreNotification } from "./getScoreNotification";
import { isGameWon } from "./isGameWon";

function App() {
  const [playerOnePoints, setPlayerOnePoints] = useState(0);
  const [playerTwoPoints, setPlayerTwoPoints] = useState(0);

  const boardText = formatTennisScore(playerOnePoints, playerTwoPoints);
  const notification = getScoreNotification(playerOnePoints, playerTwoPoints);
  const gameOver = isGameWon(playerOnePoints, playerTwoPoints);

  function scorePointForPlayerOne() {
    if (gameOver) {
      return;
    } else {
      setPlayerOnePoints((points) => points + 1);
    }
  }

  function scorePointForPlayerTwo() {
    if (gameOver) {
      return;
    } else {
      setPlayerTwoPoints((points) => points + 1);
    }
  }

  return (
    <main className="scoreboard-container">
      <h1>Player 1 and 2</h1>

      <section className="score-board">
        <p>Score Board: {boardText}</p>
      </section>

      <section className="actions">
        <button type="button" onClick={scorePointForPlayerOne} disabled={gameOver}>
          Point for Player 1
        </button>
        <button type="button" onClick={scorePointForPlayerTwo} disabled={gameOver}>
          Point for Player 2
        </button>
      </section>

      <p className="notification">{notification}</p>
    </main>
  );
}

export default App;
