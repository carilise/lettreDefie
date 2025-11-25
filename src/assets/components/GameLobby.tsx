import React from "react";
import "../styles/GameLobby.scss";

// Declarer une interface pour les props
interface GameLobbyProps {
  activePlayer: number;
  scores: [number, number];
  onLetterSelect: (letter: string) => void;
}

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const GameLobby: React.FC<GameLobbyProps> = ({
  activePlayer,
  scores,
  onLetterSelect,
}) => {
  return (
    <div className="game-lobby">
      <h1 className="title text-3xl uppercase text-red-600 tracking-wide font-bold mb-6">
        Lettre Défi
      </h1>

      <div className="scores">
        <div className={`player-score ${activePlayer === 1 ? "active" : ""}`}>
          <div>
            <h1 className="text-sm"> Joueur 1 </h1>
          </div>
          <div>
            <p>🏆 {scores[0]}</p>
          </div>
        </div>
        <div className={`player-score ${activePlayer === 2 ? "active" : ""}`}>
          <div>
            <h1 className="text-sm"> Joueur 2 </h1>
          </div>
          <div>
            <p>🏆 {scores[1]}</p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="ColorH2">Joueur {activePlayer}</h2>
        <p className="instruction">Choisissez une lettre pour votre adversaire</p>
      </div>
      <div className="letter-grid">
        {alphabet.map((letter) => (
          <button
            key={letter}
  className="w-10 h-10 text-sm bg-blue-600 text-white rounded hover:bg-blue-800 m-1"
            onClick={() => onLetterSelect(letter)}
          >
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GameLobby;
