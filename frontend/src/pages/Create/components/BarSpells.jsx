import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const BarSpells = ({
  person,
  setPerson,
  infos,
  abrirAba,
  magias,
  open,
  aba,
  tipo,
}) => {
  const selecionados = person.spell[aba];
  const limite = person.infoSpell.spellKnow[tipo] ?? 0;
  const restantes = limite - Object.keys(selecionados).length;

  function selecionarSpell(spell, nameSpell) {
    setPerson((prev) => {
      const selecionados = { ...prev.spell[aba] };
      const limite = prev.infoSpell.spellKnow[tipo] ?? 0;

      if (Object.hasOwn(selecionados, spell)) {
        delete selecionados[spell];
      } else if (Object.keys(selecionados).length < limite) {
        selecionados[spell] = nameSpell;
      }

      return {
        ...prev,
        spell: {
          ...prev.spell,
          [aba]: selecionados,
        },
      };
    });
  }

  return (
    <>
      <h3 className="text-center">Spells da classe</h3>

      <h4 className="text-[12px]">{infos}</h4>
      <div>
        <p>
          {aba} Disponiveis: {restantes}
        </p>
        <button
          className="relative mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg border p-1"
          onClick={() => abrirAba(aba)}
        >
          {aba}
          <span className="absolute right-1">
            <Plus size={15} strokeWidth={3} />
          </span>
        </button>

        <div className="overflow-hidden">
          <AnimatePresence>
            {open[aba] && (
              <motion.ul
                key="conteudo"
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="flex h-full scrollbar-none flex-wrap items-center justify-center gap-2 overflow-y-auto rounded-2xl border border-t-0"
              >
                {magias[aba].map((cantrip) => {
                  return (
                    <li
                      key={cantrip.index}
                      className="relative h-20 min-w-1/5"
                    >
                      <button
                        onClick={() =>
                          selecionarSpell(cantrip.index, cantrip.name)
                        }
                        className={`flex min-h-full min-w-full cursor-pointer flex-wrap items-center justify-center rounded-md border ${Object.hasOwn(selecionados, cantrip.index) ? "border-yellow-500" : "border-white"} text-[12px]`}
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
    </>
  );
};

export default BarSpells;
