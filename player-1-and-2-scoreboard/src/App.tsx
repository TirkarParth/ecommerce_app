import { useMemo, useState } from "react";

function App() {
  const [playerOneScore, setPlayerOneScore] = useState(0);
  const [playerTwoScore, setPlayerTwoScore] = useState(0);

  const notification = useMemo(() => {
    if (playerOneScore === playerTwoScore) {
      return "It is a tie right now.";
    }

    if (playerOneScore > playerTwoScore) {
      return "Player 1 is leading.";
    }

    return "Player 2 is leading.";
  }, [playerOneScore, playerTwoScore]);

  return (
    <main className="scoreboard-container">
      <h1>Player 1 and 2</h1>

      <section className="score-board">
        <p>
          Score Board: Player 1 - {playerOneScore} | Player 2 - {playerTwoScore}
        </p>
      </section>

      <section className="actions">
        <button type="button" onClick={() => setPlayerOneScore((score) => score + 1)}>
          Add Score to Player 1
        </button>
        <button type="button" onClick={() => setPlayerTwoScore((score) => score + 1)}>
          Add Score to Player 2
        </button>
      </section>

      <p className="notification">{notification}</p>
    </main>
  );
}

export default App;
