import { useEffect, useState } from "react";
import { PlayerContext } from "./PlayerContext";

const PlayerProvider = ({ children }) => {
  const [player, setPlayer] = useState(() => {
    const saved = localStorage.getItem("player");

    return saved ? JSON.parse(saved) : null;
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
