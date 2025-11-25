import React, { useState, useEffect } from "react";
import "../styles/GameRoom.scss";

interface GameRoomProps {
  activePlayer: number;
  letter: string;
  onSubmitWord: (word: string) => void;
}

const GameRoom: React.FC<GameRoomProps> = ({
  activePlayer,
  letter,
  onSubmitWord,
}) => {
  const [word, setWord] = useState("");
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = () => {
    if (!word.trim()) return;
    onSubmitWord(word);
    setWord("");
  };
  return (
    <>
      <div className="game-room bg-[#1d112b] rounded-xl shadow-xl p-6 max-w-xl mx-auto border border-white">
        <h2 className="player-title">Joueur {activePlayer}</h2>
        <p className="instruction">
          Trouvez un mot qui commence par <strong>{letter}</strong>
        </p>

        <div className="timer">
          ⏱️ {timeLeft} seconde{timeLeft > 1 ? "s" : ""}
        </div>
        <div className="flex flex-col items-center gap-4 w-full max-w-md mx-auto">
          <input
            type="text"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder="Entrez votre mot..."
            className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-orange-600"
          />

          <button
            onClick={handleSubmit}
            className="w-full px-4 py-3 text-lg font-semibold text-white bg-orange-600 rounded-lg shadow-md hover:bg-orange-700 active:scale-95 transition"
          >
            Valider
          </button>
        </div>
      </div>
    </>
  );
};

export default GameRoom;
