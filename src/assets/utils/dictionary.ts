export const validateWordWithAPI = async (
  word: string,
  lang: "fr" | "en"
): Promise<boolean> => {
  try {
    const response = await fetch(
      `https://api.lingvanex.com/v1/dictionary?text=${word}&src=${lang}&dst=${lang}`,
      {
        headers: {
          Authorization: "Bearer YOUR_API_KEY", // Remplace par ta vraie clé API
        },
      }
    );

    const data = await response.json();
    return data && data.result && data.result.length > 0;
  } catch (error) {
    console.error("Erreur API dictionnaire :", error);
    return false;
  }
};
