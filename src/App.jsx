import { useEffect, useState } from "react";

function App() {
  const [board, setBoard] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/game")
      .then(res => res.json())
      .then(data => setBoard(data));
  }, []);

  const handleClick = (row, col) => {
    if (board[row][col] !== "-" || message) return;

    fetch(`http://localhost:8080/game/move?row=${row}&col=${col}`, {
      method: "POST"
    })
      .then(res => res.json())
      .then(data => {
        setBoard(data);
        checkWinner(data);
      });
  };

  // 🧠 Winner logic
  const checkWinner = (b) => {
    const lines = [
      [b[0][0], b[0][1], b[0][2]],
      [b[1][0], b[1][1], b[1][2]],
      [b[2][0], b[2][1], b[2][2]],
      [b[0][0], b[1][0], b[2][0]],
      [b[0][1], b[1][1], b[2][1]],
      [b[0][2], b[1][2], b[2][2]],
      [b[0][0], b[1][1], b[2][2]],
      [b[0][2], b[1][1], b[2][0]]
    ];

    for (let line of lines) {
      if (line[0] !== "-" && line.every(cell => cell === line[0])) {
        setMessage(`${line[0]} Wins 🎉`);
        return;
      }
    }

    if (b.flat().every(cell => cell !== "-")) {
      setMessage("Draw 🤝");
    }
  };

  const resetGame = () => {
    fetch("http://localhost:8080/game/reset", {
      method: "POST"
    })
      .then(res => res.json())
      .then(data => {
        setBoard(data);
        setMessage("");
      });
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Tic Tac Toe</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 100px)",
        gap: "10px",
        justifyContent: "center"
      }}>
        {board.map((row, i) =>
          row.map((cell, j) => (
            <button
              key={`${i}-${j}`}
              onClick={() => handleClick(i, j)}
              disabled={cell !== "-" || message}
              style={{
                width: "100px",
                height: "100px",
                fontSize: "30px"
              }}
            >
              {cell !== "-" ? cell : ""}
            </button>
          ))
        )}
      </div>

      {/* 🎉 Winner message */}
      {message && <h2>{message}</h2>}

      <button onClick={resetGame} style={{ marginTop: "20px" }}>
        Reset Game
      </button>
    </div>
  );
}

export default App;