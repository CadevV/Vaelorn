import { X } from "lucide-react";
import { motion } from "motion/react";
import { useContext, useEffect } from "react";
import { PlayerContext } from "../../../context/PlayerContext";

const Modal = ({ modal, setModal }) => {
  const { player, setPlayer } = useContext(PlayerContext);

  useEffect(() => {
    function getPlayer() {
      setPlayer({ ...JSON.parse(localStorage.getItem("player")) });
    }

    getPlayer();
  }, [setPlayer]);

  return (
    <>
      <div className="bg-opacity-50 fixed inset-0 z-50 flex h-screen w-full items-center justify-center text-gray-50 backdrop-blur-lg">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="relative flex h-3/4 w-1/2 flex-col items-center justify-center rounded-2xl bg-gray-500 shadow-2xl shadow-gray-900"
        >
          <button
            onClick={() => setModal({ nome: "", open: false })}
            className="absolute top-4 right-4 flex items-center justify-center rounded-full border-2 border-yellow-700 p-1"
          >
            <X className="cursor-pointer text-yellow-500" />
          </button>

          <h2 className="m-4 text-3xl font-bold uppercase">{modal.nome}</h2>

          <div className="flex w-3/4 justify-between rounded-lg bg-amber-900 p-1 shadow-lg shadow-black">
            <div className="flex flex-col">
              <p>
                {player.name} {player.level}
              </p>
              <p>
                {player.race} {player.class}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button className="rounded-2xl bg-amber-500 p-1 cursor-pointer">
                Continuar
              </button>
              <button className="rounded-2xl bg-red-500 p-1 cursor-pointer">Deletar</button>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Modal;
