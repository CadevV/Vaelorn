import { motion } from "motion/react";
import { useState } from "react";

const ModalConfirm = ({ setPerson, person, points }) => {
  const [namePlayer, setNamePlayer] = useState("");
  const [feedback, setFeedback] = useState("");

  function pegandoNome(e) {
    setNamePlayer(e.target.value);
  }

  function enviarNome() {
    if (!namePlayer) {
      setFeedback("Preencha o nome");
      return;
    }

    if (!person.class || !person.race) {
      setFeedback("Alguma Informação Esta Faltando Preencher");
      return;
    }

    if (!person.subclass || !person.subrace) {
      setFeedback("Alguma sub Informação Esta Faltando Preencher");
      return;
    }

    if(points < 0){
      setFeedback("Distribua os pontos de habilidade")
      return
    }

    const truques = Object.arguments(person.spell.truque)

    if(person.spellKnow.cantrips_known > truques.length){
      feedback("Selecione as spell Restantes")
      return
    }

    setFeedback("");
    setPerson((prev) => ({ ...prev, name: namePlayer }));
    setNamePlayer("");
  }

  return (
    <>
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "auto" }}
        exit={{ height: 0 }}
        className="w-1/2 rounded-2xl bg-gray-950 shadow-xl shadow-yellow-500"
      >
        <div className="flex justify-center rounded-tl-2xl rounded-tr-2xl border-b bg-yellow-950 p-2 shadow-sm shadow-yellow-500">
          <h2>Confirmação de Criação</h2>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex h-full flex-col p-2"
        >
          <div className="flex flex-1 flex-col p-1">
            <label htmlFor="name" className="text-center">
              Entre com o nome
            </label>
            <input
              type="text"
              name="name"
              className="border-b p-1 outline-0"
              onChange={(e) => pegandoNome(e)}
              value={namePlayer}
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0 }}
            className="flex flex-col items-center justify-center p-2"
          >
            <button
              onClick={enviarNome}
              className="cursor-pointer rounded-3xl bg-amber-950 p-2 shadow-sm shadow-white transition duration-100 hover:translate-y-1 hover:shadow-none"
            >
              Confirmar
            </button>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0 }}
              className="text-red-400"
            >
              {feedback}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default ModalConfirm;
