
function Keyboard({ onKey, usedKeys }) {
  const keys = [
    "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P",
    "A", "S", "D", "F", "G", "H", "J", "K", "L",
    "ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACK"
  ];

  return (
    <div className="keyboard">
      {keys.map((key) => (
        <button
          key={key}
          className={`key ${usedKeys[key] || ""}`}
          onClick={() => onKey(key)}
        >
          {key === "BACK" ? "⌫" : key}
        </button>
      ))}
    </div>
  );
}

export default Keyboard;
