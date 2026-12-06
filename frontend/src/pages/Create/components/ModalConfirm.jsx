import { motion } from "motion/react";
import { useContext, useState } from "react";
import { PlayerContext } from "../../../context/PlayerContext";
import { useNavigate } from "react-router-dom";

const ModalConfirm = ({
  setPerson,
  person,
  points,
  btns,
  loading,
  setLoading,
}) => {
  const [namePlayer, setNamePlayer] = useState("");
  const [feedback, setFeedback] = useState("");
  const { player, setPlayer } = useContext(PlayerContext);

  function pegandoNome(e) {
    setNamePlayer(e.target.value);
  }
  const navigate = useNavigate();

  function enviarNome() {
    if (loading) return;

    if (!namePlayer.trim()) {
      setFeedback("Preencha o nome");
      return;
    }

    if (!person.class || !person.race) {
      setFeedback("Alguma Informação Esta Faltando Preencher");
      return;
    }

    const precisaSubrace = btns.some((el) => el.name === "Subraça");

    const precisaSubclass = btns.some((el) => el.name === "Subclass");

    if (precisaSubrace && !person.subrace) {
      setFeedback("Selecione uma sub-raça");
      return;
    }

    if (precisaSubclass && !person.subclass) {
      setFeedback("Selecione uma subclasse");
      return;
    }

    if (points !== 0) {
      setFeedback("Distribua os pontos de habilidade");
      return;
    }

    if (person.infoSpell.spell) {
      const truques = Object.keys(person.spell.truque).length;
      const magias = Object.keys(person.spell.magia).length;

      const limiteTruques = person.infoSpell.spellKnow.cantrips_known ?? 0;

      const limiteMagias = person.infoSpell.spellKnow.spell_slots_level_1 ?? 0;

      if (truques !== limiteTruques) {
        setFeedback("Selecione os truques restantes");
        return;
      }

      if (magias !== limiteMagias) {
        setFeedback("Selecione as magias restantes");
        return;
      }
    }

    if (player) {
      const confirmar = window.confirm(
        "Já existe um personagem salvo. Deseja substituí-lo?",
      );

      if (!confirmar) return;
    }

    const finalPlayer = {
      ...person,
      name: namePlayer.trim(),
    };

    setPerson(finalPlayer);
    setPlayer(finalPlayer);

    setFeedback("");
    setNamePlayer("");

    navigate("/final");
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
              disabled={loading}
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
