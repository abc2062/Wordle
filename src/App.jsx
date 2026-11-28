
import { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import "./App.css";

function App() {
  const answer = "LIGHT";

  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [usedKeys, setUsedKeys] = useState({});
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("");

  function handleKey(key) {
    if (gameOver) return;

    if (key === "BACK" || key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1));
      return;
    }

    if (key === "ENTER") {
      if (currentGuess.length !== 5) {
        setMessage("Enter 5 letters!");
        return;
      }

      const newGuesses = [...guesses, currentGuess];

      setGuesses(newGuesses);
      setCurrentGuess("");
      setMessage("");

      const colors = {};

      currentGuess.split("").forEach((letter, index) => {
        let status = "absent";

        if (answer[index] === letter) {
          status = "correct";
        } else if (answer.includes(letter)) {
          status = "present";
        }

        if (
          !colors[letter] ||
          status === "correct" ||
          (status === "present" && colors[letter] === "absent")
        ) {
          colors[letter] = status;
        }
      });

      setUsedKeys((prev) => ({ ...prev, ...colors }));

      if (currentGuess === answer) {
        setGameOver(true);
        setMessage("You won!");
      } else if (newGuesses.length === 6) {
        setGameOver(true);
        setMessage(`Game Over! The word was ${answer}`);
      }

      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + key);
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      handleKey(event.key.toUpperCase());
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  function restartGame() {
    setGuesses([]);
    setCurrentGuess("");
    setUsedKeys({});
    setGameOver(false);
    setMessage("");
  }

  return (
    <div className="app">
      <h1>WORDLE</h1>

      <GameBoard
        guesses={guesses}
        currentGuess={currentGuess}
        answer={answer}
      />

      <p>{message}</p>

      <Keyboard
        onKey={handleKey}
        usedKeys={usedKeys}
      />

      <button className="restart" onClick={restartGame}>
        New Game
      </button>
    </div>
  );
}

export default App;
