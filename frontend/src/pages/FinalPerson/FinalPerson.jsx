import { useContext, useEffect, useState } from "react";
import { PlayerContext } from "../../context/PlayerContext";
import personTeste from "./../../assets/personTeste.png";
import personTeste2 from "./../../assets/personTeste2.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const FinalPerson = () => {
  const { player, setPlayer } = useContext(PlayerContext);

  const navigate = useNavigate();

  const [sprites, setSprite] = useState([
    { src: personTeste, ativo: true },
    { src: personTeste2, ativo: false },
  ]);

  useEffect(() => {
    if (!player) {
      navigate("/");
    }
  }, [player, navigate]);

  return (
    <>
      <div className="absolute top-2 left-0 flex items-center justify-center rounded-md border text-white">
        <Link to={"/"}>
          <ChevronLeft size={30} />
        </Link>
      </div>
      <div className="flex h-screen min-h-screen items-center justify-center text-gray-50">
        <div className="flex h-6/7 min-w-2/5 flex-col gap-2 rounded-lg border p-2">
          <div className="flex flex-1 justify-between gap-2">
            <div className="w-1/3 rounded-2xl border p-1">
              <h2>Nome: {player?.name}</h2>
              <h2>Classe: {player?.class}</h2>
              {player.subclass && <h3>SubClase: {player?.subclass}</h3>}
              <h2>Raça: {player?.race}</h2>
              {player.subrace && <h3>SubRaça: {player?.subrace}</h3>}

              <div className="flex gap-2">
                <p>Defesa: {player?.def}</p>
                {player?.infoSpell?.spell && <p>Cd: {player?.infoSpell.cd}</p>}
                <p>Proficiencia: +{player?.profi}</p>
              </div>
            </div>

            <div className="w-1/3 rounded-2xl border p-1">
              <h2>Nome: {player?.name}</h2>
              <h2>Classe: {player?.class}</h2>
              {player.subclass && <h3>SubClase: {player?.subclass}</h3>}
              <h2>Raça: {player?.race}</h2>
              {player.subrace && <h3>SubRaça: {player?.subrace}</h3>}

              <div className="flex">
                <p>Defesa : {player?.def}</p>
                {player.cd && <p>Cd: {player?.cd}</p>}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex h-full w-full items-end justify-center p-2">
              <button className="w-3/4 cursor-pointer rounded-lg border p-2">
                Iniciar Campanha
              </button>
            </div>

            <figure className="flex w-1/4 flex-col items-center justify-center border bg-white">
              {sprites.map((el) =>
                el.ativo === true ? (
                  <img className="w-full" src={el.src} alt="" />
                ) : null,
              )}
              <figcaption className="flex w-full justify-between bg-amber-950">
                <ChevronLeft size={20} strokeWidth={3} />
                <ChevronRight
                  size={20}
                  strokeWidth={3}
                />
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </>
  );
};

export default FinalPerson;
