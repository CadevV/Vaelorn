import { useContext, useEffect, useState } from "react";
import { PlayerContext } from "../../context/PlayerContext";
import personTeste from "./../../assets/personTeste.png";
import personTeste2 from "./../../assets/personTeste2.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link, replace, useNavigate } from "react-router-dom";
import TableAbility from "../Create/components/TableAbility";

const FinalPerson = () => {
  const { player, setPlayer } = useContext(PlayerContext);

  const navigate = useNavigate();

  const sprites = [personTeste, personTeste2];

  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!player) {
      navigate("/", replace);
    }
  }, [player, navigate]);

  function mudarPersonagem(frente) {
    if (frente) {
      if (selected + 1 < sprites.length) {
        setSelected((prev) => prev + 1);
      }
    } else {
      if (selected + 1 >= sprites.length) {
        setSelected((prev) => prev - 1);
      }
    }
  }

  return (
    <>
      <div className="absolute top-0 left-0 text-white">
        <Link to={"/"}>
          <ChevronLeft size={30} />
        </Link>
      </div>
      <div className="flex h-screen min-h-screen items-center justify-center text-gray-50 p-2">
        <div className="flex min-h-6/7 min-w-2/5 flex-col gap-2 rounded-lg border p-2">
          <div className="flex flex-1 justify-between gap-2">
            <div className="flex w-1/3 flex-col gap-2 rounded-2xl border p-1">
              <div>
                <h2>Nome: {player?.name}</h2>
                <div className="flex flex-col gap-1">
                  <div className="flex gap-1">
                    <h2>Classe: {player?.class}</h2>
                    {player?.subclass && (
                      <h3> / SubClase: {player?.subclass}</h3>
                    )}
                  </div>
                  <div className="flex gap-1">
                    <h2>Raça: {player?.race}</h2>
                    {player?.subrace && <h3> / SubRaça: {player?.subrace}</h3>}
                  </div>
                </div>
                <h2>Level: {player?.level}</h2>
              </div>

              <div className="flex flex-col gap-1 border-t border-yellow-500">
                <p>
                  Vida: {player?.life}/{player?.lifeMax}
                </p>
                <p>Defesa: {player?.def}</p>
                {player?.infoSpell?.spell && (
                  <>
                    <div className="flex gap-2">
                      <p>Cd: {player?.infoSpell.cd} |</p>
                      <p>Bonus De Spell: {player?.infoSpell.bonusSpell}</p>
                    </div>
                  </>
                )}
                <p>Proficiencia: +{player?.profi}</p>
              </div>
            </div>

            <div className="flex w-1/3 flex-1 justify-center rounded-2xl border p-1">
              <TableAbility person={player} />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div className="flex w-full items-end justify-center p-2">
              <button className="w-3/4 cursor-pointer rounded-lg border p-2">
                Iniciar Campanha
              </button>
            </div>

            <figure className="flex w-1/4 flex-col items-center justify-center border bg-white">
              {<img src={sprites[selected]} alt="Personagem" />}
              <figcaption className="flex w-full justify-between bg-amber-950">
                <ChevronLeft
                  onClick={() => mudarPersonagem(true)}
                  size={20}
                  strokeWidth={3}
                />
                <ChevronRight
                  onClick={() => mudarPersonagem(false)}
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
