import GameLobby from "../components/GameLobby";
import GameRoom from "../components/GameRoom";
import { useState } from "react";
import FeedbackScreen from "../components/FeedbackScreen";
import { validateWordWithAPI } from "../utils/dictionary";
import LanguageSelector from "../components/LanguageSelector";

const Home = () => {
  // Choisis la langue a utiliser dans le projet
  const [language, setLanguage] =  useState<"fr" | "en" | null>(null);

  // État des scores : [scoreJoueur1, scoreJoueur2]
  const [scores, setScores] = useState<[number, number]>([0, 0]);

  // Joueur actif : 1 ou 2
  const [activePlayer, setActivePlayer] = useState(1);

  // Lettre choisie pour le tour en cours
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  // État de feedback après soumission : "success", "fail" ou null
  type FeedbackType = "success" | "fail";
  const [feedback, setFeedback] = useState<FeedbackType | null>(null);

  // Ajoute un état pour stocker le mot soumis :
  const [submittedWord, setSubmittedWord] = useState("");

  // Quand une lettre est sélectionnée dans GameLobby
  const handleLetterSelect = (letter: string) => {
    console.log(`Lettre choisie : ${letter}`);
    setSelectedLetter(letter);
  };

  // Vérifie si le mot commence par la bonne lettre
  const validateWord = (word: string, letter: string): boolean => {
    return word.trim().toLowerCase().startsWith(letter.toLowerCase());
  };

  // Quand un mot est soumis depuis GameRoom
  const handleWordSubmit = async (word: string) => {
    setSubmittedWord(word);

    const isValid = word.trim() !== "" && validateWord(word, selectedLetter!);
 

    if (isValid ) {
      const newScores = [...scores];
      newScores[activePlayer - 1] += 1;
      setScores(newScores as [number, number]);
      setFeedback("success");
    } else {
      setFeedback("fail");
    }

    setSelectedLetter(null); // Cache GameRoom
  };

  // Quand on clique sur "Continuer" dans FeedbackScreen
  const handleContinue = () => {
    setFeedback(null); // Cache FeedbackScreen
    setActivePlayer(activePlayer === 1 ? 2 : 1); // Change de joueur
  };
  // Affichage conditionnel : FeedbackScreen → GameRoom → GameLobby
  if (feedback) {
    return (
      <FeedbackScreen
        type={feedback}
        word={submittedWord}
        letter={selectedLetter ?? ""}
        player={activePlayer}
        onContinue={handleContinue}
      />
    );
  }


if (!language) {
  return <LanguageSelector onSelect={(lang) => setLanguage(lang)} />;
}

  if (selectedLetter) {
    return (
      <GameRoom
        activePlayer={activePlayer}
        letter={selectedLetter}
        onSubmitWord={handleWordSubmit}
      />
    );
  }

  return (
    <>
    <GameLobby
      activePlayer={activePlayer}
      scores={scores}
      onLetterSelect={handleLetterSelect}
    /> </>
  );
};
export default Home;
