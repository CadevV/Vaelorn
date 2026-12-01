const URL_BASE = "https://www.dnd5eapi.co/api/2014";

export const healthRpg = async () => {
  try {
    const response = await fetch(`${URL_BASE}`);

    if (!response.ok) {
      throw new Error("Erro ao buscar dados da API");
    }

    const dados = await response.json();

    console.log("API PUBLICA: [OK]");
    return dados;
  } catch (error) {
    console.error("Erro ao buscar dados da API:", error);
    throw error;
  }
};