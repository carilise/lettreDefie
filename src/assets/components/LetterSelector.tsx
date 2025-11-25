import React from "react";

interface LetterSelectorProps {
  currentPlayer: 1 | 2;
  onSelectLetter: (letter: string) => void;
}

const LetterSelector = ({
  currentPlayer,
  onSelectLetter,
}: LetterSelectorProps) => {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  return (
    <>
      <div className="letter-selector">
        <h2 className="title">
          Joueur {currentPlayer} , choisissez une lettre pour votre adversaire
        </h2>
      </div>
      <div className="letter-grid">
        {alphabet.map((letter) => (
          <button className="letter-button">
            
          </button>
        ))}
      </div>
    </>
  );
};

export default LetterSelector;
