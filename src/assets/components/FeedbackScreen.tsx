import React from "react";

interface FeedbackScreenProps {
  type: "success" | "fail";
  word: string;
  letter: string;
  player: number;
  onContinue: () => void;
}

const FeedbackScreen: React.FC<FeedbackScreenProps> = ({
  type,
  word,
  letter,
  player,
  onContinue,
}) => {
  return (
    <div className="feedback-screen bg-[#1d112b] text-white p-6 rounded-xl shadow-xl max-w-md mx-auto text-center">
      {type === "success" ? (
        <>
          <div className="text-4xl text-orange-500 font-bold mb-4">✔️ Excellent !</div>
          <p className="text-lg mb-2">
            <strong>{word.toUpperCase()}</strong> commence bien par <strong>{letter.toUpperCase()}</strong>
          </p>
          <p className="text-md mb-4">+1 point pour le Joueur {player}</p>
        </>
      ) : (
        <>
          <div className="text-4xl text-red-500 font-bold mb-4">❌ Dommage !</div>
          <p className="text-lg mb-4">Temps écoulé ou mot incorrect</p>
        </>
      )}
      <button
        onClick={onContinue}
        className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition"
      >
        Continuer
      </button>
    </div>
  );
};

export default FeedbackScreen;
