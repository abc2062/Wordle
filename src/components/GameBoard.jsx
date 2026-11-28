
import Row from "./Row";

function GameBoard({ guesses, currentGuess, answer }) {
  return (
    <div className="game-board">
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <Row
          key={index}
          guess={
            guesses[index] ||
            (index === guesses.length ? currentGuess : "")
          }
          answer={answer}
        />
      ))}
    </div>
  );
}

export default GameBoard;
