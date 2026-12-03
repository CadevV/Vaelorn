import { useEffect } from "react";
import TableAbility from "./TableAbility";
import { getAbilityModifier, getFinalAbility } from "../../../game/calcAbility";

const ContPerson = ({ person, setPerson }) => {
  useEffect(() => {
    const abilityModifier = () => {
      const newModifiers = {};
      for (const attr in person.attributes) {
        const finalAbility = getFinalAbility(
          attr,
          person.attributes,
          person.racialBonus,
        );

        newModifiers[attr] = getAbilityModifier(finalAbility);
      }
      setPerson((prev) => ({
        ...prev,
        modifiers: newModifiers,
      }));

      console.log("Modificadores atualizados:", newModifiers);
    };

    abilityModifier();
  }, [person.racialBonus, person.attributes, setPerson]);

  return (
    <>
      <div className="flex justify-between gap-2">
        <div className="flex flex-col gap-2">
          <h3>Raça: {person.race ? person.race : "Nenhuma"}</h3>
          <h3>Classe: {person.class ? person.class : "Nenhuma"}</h3>
        </div>

        <div className="flex w-1/2 flex-col items-end gap-2">
          <div className="flex w-3/4 justify-between">
            <h3>Nível: {person.level}</h3>
            <h3>Bonus</h3>
          </div>

          <TableAbility person={person} setPerson={setPerson} />
        </div>
      </div>

      <button className="mt-auto rounded-lg border border-yellow-500 p-3 hover:bg-gray-700">
        Criar Personagem
      </button>
    </>
  );
};

export default ContPerson;
