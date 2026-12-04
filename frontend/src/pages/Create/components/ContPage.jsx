import { getRaceAbilityModifiers } from "../../../game/calcAbility";
import { subclass } from "../../../game/class";
import { getClassesQueryApi, getClassLevelApi } from "../../../services/apiRpg";
import BoxSpells from "./BoxSpells";
import TableAbility from "./TableAbility";

const ContPage = ({
  openPage,
  setPerson,
  setBtns,
  person,
  points,
  setPoints,
}) => {
  async function selectRace(raceSelect) {
    const data = await getRaceAbilityModifiers(raceSelect);

    setPerson((prev) => ({
      ...prev,
      race: raceSelect,
      racialBonus: data,
    }));
  }

  async function selectClass(classSelect) {
    if(classSelect === person.class) return

    setPerson((prev) => ({
      ...prev,
      class: classSelect,
      subclass: "",
      spell: {
        ...prev.spell,
        truque: {},
        magia: {},
      },
    }));

    const classQuery = await getClassesQueryApi(classSelect);

    const lifeDice = classQuery.hit_die;

    setPerson((prev) => ({
      ...prev,
      lifeDice: lifeDice,
    }));

    const classQueryLevel = await getClassLevelApi(classSelect, person.level);
    setBtns((prevBtns) => prevBtns.filter((btn) => btn.name !== "Magias"));
    setPerson((prev) => ({
      ...prev,
      infoSpell: {
        ...prev.infoSpell,
        attrCon: "",
        spell: false,
      },
    }));

    if (
      classQuery.spells &&
      classQuery.spells.length > 0 &&
      classQuery.spellcasting.level <= person.level
    ) {
      setBtns((prevBtns) => [...prevBtns, { name: "Magias" }]);
      setPerson((prev) => ({
        ...prev,
        infoSpell: {
          ...prev.infoSpell,
          attrCon: classQuery.spellcasting.spellcasting_ability.index,
          spell: true,
          spellKnow: classQueryLevel.spellcasting,
        },
      }));

      console.log(person);
    } else {
      setBtns((prevBtns) => prevBtns.filter((btn) => btn.name !== "Magias"));
      setPerson((prev) => ({
        ...prev,
        infoSpell: { ...prev.infoSpell, attrCon: "", spell: false },
      }));
    }

    const subClass = subclass(classSelect, person.level);

    setBtns((prevBtns) => prevBtns.filter((btn) => btn.name !== "Subclass"));
    if (subClass) {
      setBtns((prevBtns) => [...prevBtns, { name: "Subclass" }]);
    } else {
      setBtns((prevBtns) => prevBtns.filter((btn) => btn.name !== "Subclass"));
    }
  }

  function selectSubclass(subclass) {
    setPerson((prev) => ({
      ...prev,
      subclass: subclass,
    }));
  }
  return (
    <>
      <div className="flex-1 p-4 overflow-auto scrollbar-none">
        <h2 className="text-xl font-bold">{openPage.name}</h2>
        {openPage.race ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {openPage.race.map((race) => (
              <li
                key={race.index}
                className="flex aspect-square h-1/5 w-1/5 cursor-pointer items-center justify-center rounded-lg border border-yellow-500 bg-gray-300 p-2 text-gray-900 hover:bg-gray-700"
                onClick={() => selectRace(race.index)}
              >
                {race.name}
              </li>
            ))}
          </ul>
        ) : openPage.class ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {openPage.class.map((classe) => (
              <li
                key={classe.index}
                className="flex aspect-square h-1/5 w-1/5 cursor-pointer items-center justify-center rounded-lg border border-yellow-500 bg-gray-300 p-2 text-gray-900 hover:bg-gray-700"
                onClick={() => selectClass(classe.index)}
              >
                {classe.name}
              </li>
            ))}
          </ul>
        ) : openPage.tabel ? (
          <div className="mt-4 flex flex-col gap-2">
            <TableAbility
              person={person}
              add
              setPerson={setPerson}
              points={points}
              setPoints={setPoints}
            />
          </div>
        ) : openPage.subclass ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {openPage.subclass.map((race) => (
              <li
                key={race.index}
                className="flex aspect-square h-1/5 w-1/5 cursor-pointer items-center justify-center rounded-lg border border-yellow-500 bg-gray-300 p-2 text-gray-900 hover:bg-gray-700"
                onClick={() => selectSubclass(race.index)}
              >
                {race.name}
              </li>
            ))}
          </ul>
        ) : (
          openPage.magias && <BoxSpells person={person} setPerson={setPerson} />
        )}
      </div>
    </>
  );
};

export default ContPage;
