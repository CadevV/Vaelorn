import { getClassesQueryApi, getSpells } from "../../../services/apiRpg";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import BarSpells from "./BarSpells";

const BoxSpells = ({ person, setPerson }) => {
  const [open, setOpen] = useState({ truque: false, magia: false });
  const [infos, setInfos] = useState({ infoTruque: "", infoMagia: "" });
  const [magias, setMagias] = useState({ truque: [], magia: [] });

  useEffect(() => {
    async function infosPage() {
      const infoDesc = await getClassesQueryApi(person.class);

      setInfos((prev) => ({
        ...prev,
        infoTruque: infoDesc.spellcasting.info[0].desc,
        infoMagia: infoDesc.spellcasting.info[1].desc,
      }));
    }
    async function pegarSpells() {
      const spells = await getSpells(person.class);

      const truques = spells.filter((spell) => spell.level === 0);
      const magias = spells.filter((spell) => spell.level === 1);

      setMagias((prev) => ({ ...prev, truque: truques, magia: magias }));
    }

    pegarSpells();

    infosPage();
  }, [person.class]);

  function abrirAba(aba) {
    setOpen((prev) => ({ ...prev, [aba]: !prev[aba] }));
  }

  return (
    <>
      <motion.div layout>
        <BarSpells
          infos={infos.infoTruque}
          abrirAba={abrirAba}
          magias={magias}
          setPerson={setPerson}
          person={person}
          open={open}
          aba={"truque"}
          tipo={"cantrips_known"}
        />

        <BarSpells
          infos={infos.infoMagia}
          abrirAba={abrirAba}
          magias={magias}
          setPerson={setPerson}
          person={person}
          open={open}
          aba={"magia"}
          tipo={"spell_slots_level_1"}
        />
      </motion.div>
    </>
  );
};

export default BoxSpells;
