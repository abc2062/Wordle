
import Tile from "./Tile";

function Row({ guess, answer }) {
  const letters = guess.split("");

  const getStatus = (letter, index) => {
    if (letter === answer[index]) {
      return "correct";
    }

    if (answer.includes(letter)) {
      return "present";
    }

    return "absent";
  };

  return (
    <div className="row">
      {[0, 1, 2, 3, 4].map((index) => (
        <Tile
          key={index}
          letter={letters[index] || ""}
          status={
            guess.length === 5
              ? getStatus(letters[index], index)
              : ""
          }
        />
      ))}
    </div>
  );
}

export default Row;
