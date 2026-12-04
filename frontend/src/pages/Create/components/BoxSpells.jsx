import { Plus } from "lucide-react";
import { getClassesQueryApi, getSpells } from "../../../services/apiRpg";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const BoxSpells = ({ person, setPerson }) => {
  const [open, setOpen] = useState({ truque: false });
  const [truques, setTruques] = useState({
    contador: person.infoSpell.spellKnow.cantrips_known,
    select: person.infoSpell.spellKnow.cantrips_known,
  });
  const [infos, setInfos] = useState({ infoTruque: "" });
  const [magias, setMagias] = useState({ truques: [], truquesSelect: [] });

  useEffect(() => {
    async function infosPage() {
      const infoDesc = await getClassesQueryApi(person.class);

      setInfos((prev) => ({
        ...prev,
        infoTruque: infoDesc.spellcasting.info[0].desc,
      }));
    }
    async function pegarTruque() {
      const truques = await getSpells(person.class, 0);

      setMagias((prev) => ({ ...prev, truques: truques }));
    }

    pegarTruque();

    infosPage();
  }, [person.class]);

  function selecionarTruque(truque, nameTruque) {
    if (magias.truquesSelect.length >= truques.select) {
      limparSeleção();
      return;
    }

    setMagias((prev) => ({
      ...prev,
      truquesSelect: [...prev.truquesSelect, truque],
    }));

    setTruques((prev) => ({ ...prev, contador: prev.contador - 1 }));

    setPerson((prev) => ({
      ...prev,
      spell: { truques: { [truque]: nameTruque } },
    }));

    console.log(person);
  }

  function limparSeleção() {
    setMagias((prev) => ({
      ...prev,
      truquesSelect: [],
    }));

    setTruques({
      contador: person.infoSpell.spellKnow.cantrips_known,
      select: person.infoSpell.spellKnow.cantrips_known,
    });
  }

  function abrirAba(aba) {
    setOpen((prev) => ({ ...prev, [aba]: !prev[aba] }));
  }

  return (
    <>
      <div>
        <h3 className="text-center">Spells da classe</h3>

        <h4 className="text-[12px]">{infos.infoTruque}</h4>
        <div>
          <p>Truques Disponiveis: {truques.contador}</p>
          <button
            className="relative mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg border p-1"
            onClick={() => abrirAba("truque")}
          >
            Truques
            <span className="absolute right-1">
              <Plus size={15} strokeWidth={3} />
            </span>
          </button>

          <div className="h-50 overflow-hidden">
            <AnimatePresence>
              {open.truque && (
                <motion.ul
                  initial={{ y: -100 }}
                  animate={{ y: 0 }}
                  exit={{ y: -200 }}
                  className="flex h-full flex-wrap items-center justify-center gap-2 overflow-y-auto rounded-2xl border border-t-0"
                >
                  {magias.truques.map((cantrip) => {
                    return (
                      <li key={cantrip.index} className="h-20 min-w-1/5">
                        <button
                          onClick={() =>
                            selecionarTruque(cantrip.index, cantrip.name)
                          }
                          className={`flex min-h-full min-w-full cursor-pointer flex-wrap items-center justify-center rounded-md border ${magias.truquesSelect.find((el) => el === cantrip.index) ? "border-yellow-500" : "border-white"} text-[12px]`}
                        >
                          {cantrip.name}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
};

export default BoxSpells;
