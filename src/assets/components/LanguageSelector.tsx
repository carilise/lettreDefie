
import React from "react";
import "../styles/LanguageSelector.scss"; // Tu peux créer ce fichier pour les animations

interface Props {
  onSelect: (lang: "fr" | "en") => void;
}

const LanguageSelector: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="language-selector fade-in flex flex-col items-center justify-center h-screen bg-[#181022] text-white">
      <h1 className="text-3xl font-bold mb-4">Bienvenue dans le jeu des mots 🎉</h1>
      <p className="text-lg mb-8">Choisissez votre langue pour commencer</p>
      <div className="flex gap-6">
        <button
          onClick={() => onSelect("fr")}
          className="px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-lg flex items-center gap-2 shadow-md transition"
        >
          🇫🇷 Français
        </button>
        <button
          onClick={() => onSelect("en")}
          className="px-6 py-3 rounded-lg bg-green-700 hover:bg-green-800 text-white text-lg flex items-center gap-2 shadow-md transition"
        >
          🇬🇧 English
        </button>
      </div>
    </div>
  );
};

export default LanguageSelector;

