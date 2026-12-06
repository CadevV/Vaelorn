import { Ellipsis, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BtnAside from "./components/BtnAside";
import ContPage from "./components/ContPage";
import { getRacesApi } from "../../services/apiRpg";
import ContPerson from "./components/ContPerson";
import ContInv from "./components/ContInv";
import ContNav from "./components/ContNav";
import ContSpell from "./components/ContSpell";
import {
  calcBonusSpell,
  calcCd,
  calcDef,
  calcLife,
  calcProfi,
} from "../../game/calcPerson";
import {
  getAbilityModifier,
  getFinalAbility,
  savingTeste,
} from "../../game/calcAbility";

const CreateChar = () => {
  const [loading, setLoading] = useState(false);
  const [openPage, setOpenPage] = useState({
    name: "Raça",
    race: [],
    class: [],
  });
  const [btns, setBtns] = useState([
    { name: "Raça" },
    { name: "Classe" },
    { name: "Atributos" },
  ]);
  const [person, setPerson] = useState({
    name: "",
    race: "",
    subrace: "",
    level: 1,
    class: "",
    subclass: "",
    profi: 2,
    lifeDice: 0,
    life: 0,
    lifeMax: 0,
    lifeTemp: 0,
    def: 0,
    proficiencies: [],
    saveTest: [],
    savingThrows: [],
    infoSpell: {
      cd: 8,
      bonusSpell: 0,
      attrCon: "",
      spell: false,
      spellKnow: { cantrips_known: 0, spell_slots_level_1: 0 },
    },
    features: [],
    inventory: [],
    spell: { truque: {}, magia: {} },
    attributes: {
      str: 8,
      dex: 8,
      con: 8,
      int: 8,
      wis: 8,
      cha: 8,
    },
    racialBonus: {
      str: 0,
      dex: 0,
      con: 0,
      int: 0,
      wis: 0,
      cha: 0,
    },
    subRacialBonus: {
      str: 0,
      dex: 0,
      con: 0,
      int: 0,
      wis: 0,
      cha: 0,
    },
    modifiers: {
      str: -1,
      dex: -1,
      con: -1,
      int: -1,
      wis: -1,
      cha: -1,
    },
  });

  const [points, setPoints] = useState(27);

  const [menuPreview, setMenuPreview] = useState([
    {
      name: "nav",
      ativo: false,
    },
    {
      name: "geral",
      ativo: true,
    },
    {
      name: "inv",
      ativo: false,
    },
  ]);

  useEffect(() => {
    const getRaces = async () => {
      const races = await getRacesApi();
      setOpenPage((prevState) => ({ ...prevState, race: races.results }));
    };

    getRaces();
  }, [setOpenPage]);

  function menu(aba) {
    setMenuPreview((prev) =>
      prev.map((el) => ({
        ...el,
        ativo: el.name === aba,
      })),
    );
  }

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

      const newSaving = person.savingThrows.map((el) => ({
        ...el,
        bonus: savingTeste(proficiencia, newModifiers[el.index]),
      }));

      setPerson((prev) => ({
        ...prev,
        life: life,
        lifeMax: life,
        def: defesa,
        modifiers: newModifiers,
        profi: proficiencia,
        saveTest: newSaving,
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
    person.savingThrows,
  ]);

  return (
    <>
      <Link
        to={"/"}
        className="absolute top-2 right-2 rounded-lg border border-gray-50 p-2 hover:bg-gray-700"
      >
        <X className="text-yellow-500" />
      </Link>
      <div className="flex h-screen w-screen items-center justify-center gap-2 p-2 text-gray-50 max-md:flex-col">
        <div className="flex h-3/4 w-1/2 rounded-lg border shadow-md shadow-yellow-500">
          <aside className="w-1/4 border-r p-2">
            <ul className="flex flex-col gap-2">
              {btns.map((btn) => (
                <BtnAside
                  key={btn.name}
                  name={btn.name}
                  person={person}
                  setOpenPage={setOpenPage}
                />
              ))}
            </ul>
          </aside>

          <div className="flex w-3/4 flex-col p-1">
            <ContPage
              openPage={openPage}
              setPerson={setPerson}
              setBtns={setBtns}
              person={person}
              points={points}
              setPoints={setPoints}
              setMenuPreview={setMenuPreview}
              loading={loading}
              setLoading={setLoading}
            />
          </div>
        </div>

        <div className="flex h-3/4 w-1/2 flex-col rounded-lg border shadow-md shadow-yellow-500">
          <div className="relative flex items-center justify-between rounded-tl-lg rounded-tr-lg border-b bg-yellow-950 p-2 shadow-sm shadow-yellow-500">
            <h2>Montagem da Ficha</h2>
            <button onClick={() => menu("nav")} className="cursor-pointer">
              <Ellipsis size={26} strokeWidth={3} />
            </button>
          </div>
          <div className="flex h-full flex-1 flex-col gap-2 overflow-auto p-2">
            {menuPreview.find((el) => el.name == "nav" && el.ativo == true) ? (
              <ContNav menu={menu} menuPreview={menuPreview} />
            ) : menuPreview.find(
                (el) => el.name == "geral" && el.ativo == true,
              ) ? (
              <ContPerson
                person={person}
                setPerson={setPerson}
                points={points}
                btns={btns}
                loading={loading}
                setLoading={setLoading}
              />
            ) : menuPreview.find(
                (el) => el.name == "magia" && el.ativo == true,
              ) && person.infoSpell.spell ? (
              <ContSpell person={person} />
            ) : (
              menuPreview.find(
                (el) => el.name == "inv" && el.ativo == true,
              ) && <ContInv person={person} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default CreateChar;
