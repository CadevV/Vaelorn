import { useEffect, useState } from "react";
import { PlayerContext } from "./PlayerContext";

const PlayerProvider = ({ children }) => {
  const [player, setPlayer] = useState(() => {
    try {
      const saved = localStorage.getItem("player");

      if (!saved) return null;

      const data = JSON.parse(saved);

      if (!data?.name || !data?.attributes) {
        return null;
      }

      return data;
    } catch (error) {
      console.error("Save inválido:", error);
      return null;
    }
  });

  useEffect(() => {
    if (player) {
      localStorage.setItem("player", JSON.stringify(player));
    } else {
      localStorage.removeItem("player");
    }
  }, [player]);

  return (
    <>
      <PlayerContext.Provider value={{ player, setPlayer }}>
        {children}
      </PlayerContext.Provider>
    </>
  );
};

export default PlayerProvider;
