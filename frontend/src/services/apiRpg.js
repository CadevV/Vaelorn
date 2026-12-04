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

export const getRacesApi = async () => {
  try {
    const response = await fetch(`${URL_BASE}/races`);
    if (!response.ok) {
      throw new Error("Erro ao buscar raças da API");
    }

    const dados = await response.json();
    return dados;
  } catch (error) {
    console.error("Erro ao buscar raças da API:", error);
    throw error;
  }
};

export const getRacesQueryApi = async (raceIndex) => {
  try {
    const response = await fetch(`${URL_BASE}/races/${raceIndex}`);
    if (!response.ok) {
      throw new Error("Erro ao buscar detalhes da raça na API");
    }

    const dados = await response.json();
    return dados;
  } catch (error) {
    console.error("Erro ao buscar detalhes da raça na API:", error);
    throw error;
  }
};

export const getClassesApi = async () => {
  try {
    const response = await fetch(`${URL_BASE}/classes`);
    if (!response.ok) {
      throw new Error("Erro ao buscar classes da API");
    }
    const dados = await response.json();
    return dados;
  } catch (error) {
    console.error("Erro ao buscar classes da API:", error);
    throw error;
  }
};

export const getClassesQueryApi = async (classIndex) => {
  try {
    const response = await fetch(`${URL_BASE}/classes/${classIndex}`);
    if (!response.ok) {
      throw new Error("Erro ao buscar detalhes da classe na API");
    }
    const dados = await response.json();
    return dados;
  } catch (error) {
    console.error("Erro ao buscar detalhes da classe na API:", error);
    throw error;
  }
};

export const getClassLevelApi = async (classIndex, level) =>{
    try {
    const response = await fetch(`${URL_BASE}/classes/${classIndex}/levels/${level}`);
    if (!response.ok) {
      throw new Error("Erro ao buscar detalhes da classe na API");
    }
    const dados = await response.json();
    return dados;
  } catch (error) {
    console.error("Erro ao buscar detalhes da classe na API:", error);
    throw error;
  }
} 

export const getSpells = async (classIndex) => {
  try {
    const response = await fetch(`${URL_BASE}/classes/${classIndex}/spells`);

    if (!response.ok) {
      throw new Error("Erro ao buscar spells na API");
    }
    const dados = await response.json();

    return dados.results
  } catch (error) {
    console.error("Erro ao buscar spells na API:", error);
    throw error;
  }
};

export const getSubracesApi = async (subrace) => {
  try {
    const response = await fetch(
      `${URL_BASE}/subraces/${subrace}`
    );

    if (!response.ok) {
      throw new Error("Erro ao buscar sub-raça");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};