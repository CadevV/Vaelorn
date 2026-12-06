import { useContext } from "react";
import { PlayerContext } from "../../context/PlayerContext";
import personTeste from "./../../assets/personTeste.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const FinalPerson = () => {
  const { player, setPlayer } = useContext(PlayerContext);

  return (
    <>
      <div className="absolute top-2 left-0 flex items-center justify-center rounded-md border text-white">
        <Link to={"/"}>
          <ChevronLeft size={30} />
        </Link>
      </div>
      <div className="flex h-screen min-h-screen items-center justify-center text-gray-50">
        <div className="flex h-6/7 min-w-2/5 flex-col rounded-lg border p-2">
          <div className="flex-1">
            <h2>{player.name}</h2>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex h-full w-full items-end justify-center p-2">
              <button className="w-3/4 rounded-lg border p-2 cursor-pointer">
                Iniciar Campanha
              </button>
            </div>

            <figure className="flex w-1/4 flex-col items-center justify-center border bg-white">
              <img className="w-full" src={personTeste} alt="" />
              <figCaption className="flex w-full justify-between bg-amber-950">
                <ChevronLeft size={20} strokeWidth={3} />
                <ChevronRight size={20} strokeWidth={3} />
              </figCaption>
            </figure>
          </div>
        </div>
      </div>
    </>
  );
};

export default FinalPerson;
