import { getRaceAbilityModifiers, savingTeste } from "../../../game/calcAbility";
import { subclass } from "../../../game/class";
import { subrace } from "../../../game/race";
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
  setMenuPreview,
}) => {
  async function selectRace(raceSelect) {
    if (raceSelect === person.race) return;

    const data = await getRaceAbilityModifiers(raceSelect, false);

    setPerson((prev) => ({
      ...prev,
      race: raceSelect,
      subrace: "",
      racialBonus: data,
      subRacialBonus: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
    }));

    const subraces = await subrace(raceSelect);

    setBtns((prevBtns) => prevBtns.filter((btn) => btn.name !== "Subraça"));
    if (subraces) {
      setBtns((prevBtns) => [...prevBtns, { name: "Subraça" }]);
    }
  }

  async function selectClass(classSelect) {
    if (classSelect === person.class) return;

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

    const proficiencesQuery = classQuery.proficiencies 
    const saving = classQuery.saving_throws
    const lifeDice = classQuery.hit_die;
    let newSaving = []

    for(const i in saving){
      newSaving = [
        ...newSaving,
        {
          ...saving[i],
          bonus: savingTeste(person.profi, person.modifiers[saving[i].index]),
        }
      ]
    }

    setPerson((prev) => ({
      ...prev,
      proficiencies: proficiencesQuery,
      saveTest: newSaving,
      lifeDice: lifeDice,
    }));

    const classQueryLevel = await getClassLevelApi(classSelect, person.level);

    const featuresClass = classQueryLevel.features

    setBtns((prevBtns) => prevBtns.filter((btn) => btn.name !== "Magias"));
    setPerson((prev) => ({
      ...prev,
      features: featuresClass,
      infoSpell: {
        ...prev.infoSpell,
        attrCon: "",
        spell: false,
      },
    }));

    setMenuPreview((prev) => prev.filter((el) => el.name !== "magia"));
    if (
      classQuery.spells &&
      classQuery.spells.length > 0 &&
      classQuery.spellcasting.level <= person.level
    ) {
      setBtns((prevBtns) => [...prevBtns, { name: "Magias" }]);
      setMenuPreview((prev) => [
        ...prev,
        {
          name: "magia",
          ativo: false,
        },
      ]);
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
    }
  }

  function selectSubclass(subclass) {
    setPerson((prev) => ({
      ...prev,
      subclass: subclass,
    }));
  }

  async function selectSubrace(subrace) {
    const data = await getRaceAbilityModifiers(subrace, true);

    setPerson((prev) => ({
      ...prev,
      subrace: subrace,
      subRacialBonus: data,
    }));
  }

  return (
    <>
      <div className="flex-1 scrollbar-none overflow-auto p-4">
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
        ) : openPage.magias ? (
          <BoxSpells person={person} setPerson={setPerson} />
        ) : openPage.subrace ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {openPage.subrace.map((race) => (
              <li
                key={race.index}
                className="flex aspect-square h-1/5 w-1/5 cursor-pointer items-center justify-center rounded-lg border border-yellow-500 bg-gray-300 p-2 text-gray-900 hover:bg-gray-700"
                onClick={() => selectSubrace(race.index)}
              >
                {race.name}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
};

export default ContPage;
