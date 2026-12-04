import { useEffect, useState } from "react";
import TableAbility from "./TableAbility";
import { getAbilityModifier, getFinalAbility } from "../../../game/calcAbility";
import {
  calcBonusSpell,
  calcCd,
  calcDef,
  calcLife,
  calcProfi,
} from "../../../game/calcPerson";
import ModalConfirm from "./ModalConfirm";
import { AnimatePresence } from "motion/react";

const ContPerson = ({ person, setPerson }) => {
  useEffect(() => {
    const buildPlayer = () => {
      const newModifiers = {};
      for (const attr in person.attributes) {
        const finalAbility = getFinalAbility(
          attr,
          person.attributes,
          person.racialBonus,
          person.subRacialBonus,
        );

        newModifiers[attr] = getAbilityModifier(finalAbility);
      }

      const proficiencia = calcProfi(person.level);
      const life = calcLife(person.lifeDice, person.level, newModifiers.con);
      const defesa = calcDef(newModifiers.dex);
      let cd;
      let bSpell;
      if (person.infoSpell.spell) {
        cd = calcCd(newModifiers[person.infoSpell.attrCon], proficiencia);
        bSpell = calcBonusSpell(
          newModifiers[person.infoSpell.attrCon],
          proficiencia,
        );
      } else {
        cd = 0;
        bSpell = 0;
      }

      setPerson((prev) => ({
        ...prev,
        life: life,
        lifeMax: life,
        def: defesa,
        modifiers: newModifiers,
        profi: proficiencia,
        infoSpell: { ...prev.infoSpell, cd: cd, bonusSpell: bSpell },
      }));
    };

    buildPlayer();
  }, [
    person.racialBonus,
    person.lifeDice,
    person.attributes,
    setPerson,
    person.level,
    person.infoSpell.attrCon,
    person.infoSpell.spell,
    person.subRacialBonus,
  ]);

  const [openConfirm, setOpenConfirm] = useState(false);

  return (
    <>
      <div className="relative flex justify-between gap-2">
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-1">
            <h3>Raça: {person.race ? person.race : "Nenhuma"}</h3>
            {person.subrace && <h3>Subrace: {person.subrace}</h3>}
            <h3>Classe: {person.class ? person.class : "Nenhuma"}</h3>
            {person.subclass && <h3>Subclass: {person.subclass}</h3>}
          </div>

          <div className="flex flex-col gap-3">
            <div>
              {person.class ? (
                <h3>
                  Vida: {person.life}/{person.lifeMax}
                </h3>
              ) : (
                <h3>Vida: Não Definida</h3>
              )}
              <h3>Defesa: {person.def} </h3>
              <h3>Proficiencia: {person.profi}</h3>
            </div>

            {person.infoSpell.spell && (
              <>
                <div className="flex flex-col gap-1 rounded-lg border p-1">
                  <h3>Magias/Truques</h3>
                  <h4>cd: {person.infoSpell.cd}</h4>
                  <h4>Bonus de ataque magico: {person.infoSpell.bonusSpell}</h4>
                  <h4>Atributo de conjuração: {person.infoSpell.attrCon}</h4>
                  <h4>Numero de magias Conhecidas</h4>
                  <ul>
                    <li>
                      <h5>
                        Truques: {person.infoSpell.spellKnow.cantrips_known}
                      </h5>
                    </li>
                    <li>
                      <h5>
                        Magias slot 1:{" "}
                        {person.infoSpell.spellKnow.spell_slots_level_1}
                      </h5>
                    </li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex w-1/2 flex-col items-end gap-2">
          <div className="flex w-3/4 justify-between">
            <h3>Nível: {person.level}</h3>
            <h3>Bonus</h3>
          </div>

          <TableAbility person={person} setPerson={setPerson} />
        </div>
      </div>

      <button
        onClick={() => setOpenConfirm((prev) => !prev)}
        className="mt-auto rounded-lg border border-yellow-500 p-3 hover:bg-gray-700"
      >
        Criar Personagem
      </button>

      <div className="absolute top-1/2 left-1/2 flex w-full -translate-1/2 items-center justify-center">
        <AnimatePresence>{openConfirm && <ModalConfirm />}</AnimatePresence>
      </div>
    </>
  );
};

export default ContPerson;
