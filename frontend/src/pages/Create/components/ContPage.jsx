import { kits } from "../../../data/initialKits";
import { getRaceAbilityModifiers } from "../../../game/calcAbility";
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
  loading,
  setLoading,
}) => {
  async function selectRace(raceSelect) {
    if (loading || raceSelect === person.race) return;

    setLoading(true);

    try {
      const data = await getRaceAbilityModifiers(raceSelect, false);
      const subraces = await subrace(raceSelect);

      setPerson((prev) => ({
        ...prev,
        race: raceSelect,
        subrace: "",
        racialBonus: data,
        subRacialBonus: {
          str: 0,
          dex: 0,
          con: 0,
          int: 0,
          wis: 0,
          cha: 0,
        },
      }));

      setBtns((prevBtns) => {
        const btns = prevBtns.filter((btn) => btn.name !== "Subraça");

        return subraces ? [...btns, { name: "Subraça" }] : btns;
      });
    } catch (error) {
      console.error("Erro ao selecionar raça:", error);
    } finally {
      setLoading(false);
    }
  }

  async function selectClass(classSelect) {
    if (loading || classSelect === person.class) return;

    setLoading(true);

    try {
      const classQuery = await getClassesQueryApi(classSelect);

      const classQueryLevel = await getClassLevelApi(classSelect, person.level);

      const kit = Object.values(kits).find((el) =>
        el.class.includes(classSelect),
      );

      const conjurador = Boolean(
        classQuery.spells?.length &&
        classQuery.spellcasting &&
        classQuery.spellcasting.level <= person.level,
      );

      const subClass = subclass(classSelect, person.level);

      const attrCon = conjurador
        ? classQuery.spellcasting.spellcasting_ability.index
        : "";

      const spellKnow = conjurador
        ? classQueryLevel.spellcasting
        : {
            cantrips_known: 0,
            spell_slots_level_1: 0,
          };

      setPerson((prev) => ({
        ...prev,
        class: classSelect,
        subclass: "",
        proficiencies: classQuery.proficiencies,
        savingThrows: classQuery.saving_throws,
        lifeDice: classQuery.hit_die,
        inventory: [...(kit?.items ?? [])],
        features: classQueryLevel.features,

        spell: {
          ...prev.spell,
          truque: {},
          magia: {},
        },

        infoSpell: {
          ...prev.infoSpell,
          attrCon: attrCon,
          spell: conjurador,
          spellKnow: spellKnow,
        },
      }));

      setBtns((prevBtns) => {
        const btns = prevBtns.filter(
          (btn) => btn.name !== "Magias" && btn.name !== "Subclass",
        );

        if (conjurador) {
          btns.push({ name: "Magias" });
        }

        if (subClass) {
          btns.push({ name: "Subclass" });
        }

        return btns;
      });

      setMenuPreview((prev) => {
        const magiaAtiva = prev.some((el) => el.name === "magia" && el.ativo);

        const menu = prev
          .filter((el) => el.name !== "magia")
          .map((el) => ({
            ...el,
            ativo: magiaAtiva ? el.name === "geral" : el.ativo,
          }));

        if (conjurador) {
          menu.push({
            name: "magia",
            ativo: false,
          });
        }

        return menu;
      });
    } catch (error) {
      console.error("Erro ao selecionar classe:", error);
    } finally {
      setLoading(false);
    }
  }

  function selectSubclass(subclass) {
    setPerson((prev) => ({
      ...prev,
      subclass: subclass,
    }));
  }

  async function selectSubrace(subrace) {
    if (loading || subrace === person.subrace) return;

    setLoading(true);

    try {
      const data = await getRaceAbilityModifiers(subrace, true);

      setPerson((prev) => ({
        ...prev,
        subrace: subrace,
        subRacialBonus: data,
      }));
    } catch (error) {
      console.error("Erro ao selecionar sub-raça:", error);
    } finally {
      setLoading(false);
    }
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
