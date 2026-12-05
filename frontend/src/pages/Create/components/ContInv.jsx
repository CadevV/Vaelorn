import { equipaments } from "../../../game/calcEquip";

const ContInv = ({ person }) => {
  return (
    <>
      <div className="flex w-full flex-col flex-wrap">
        <div className="flex w-full justify-between">
          <div className="min-h-30 w-1/3 rounded-lg border p-2">
            <h2 className="text-2xl text-shadow-2xs text-shadow-amber-300">
              Proficiencias
            </h2>
            <ul className="flex flex-col justify-center">
              {person.proficiencies.length > 0 ? (
                person.proficiencies.map((el) => (
                  <li key={el.index}>{el.name}</li>
                ))
              ) : (
                <p>Nenhuma</p>
              )}
            </ul>
          </div>

          <div className="min-h-30 w-1/3 rounded-lg border p-2">
            <h2 className="text-2xl text-shadow-2xs text-shadow-amber-300">
              Teste Resistencia
            </h2>
            <ul className="flex flex-col justify-center">
              {person.saveTest.length > 0 ? (
                person.saveTest.map((el) => (
                  <li key={el.index}>
                    {el.name} : {el.bonus}
                  </li>
                ))
              ) : (
                <p>Nenhuma</p>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col flex-wrap">
        <div className="flex w-full justify-between">
          <div className="min-h-30 w-1/3 rounded-lg border p-2">
            <h2 className="text-2xl text-shadow-2xs text-shadow-amber-300">
              Habilidades Classe
            </h2>
            <ul className="flex flex-col justify-center">
              {person.features.length > 0 ? (
                person.features.map((el) => (
                  <li key={el.index}>{el.name}</li>
                ))
              ) : (
                <p>Nenhuma</p>
              )}
            </ul>
          </div>

          <div className="min-h-30 w-1/3 rounded-lg border p-2">
            <h2 className="text-2xl text-shadow-2xs text-shadow-amber-300">
              Inventario
            </h2>
            <ul className="flex flex-col justify-center">
              {person.inventory.length > 0 ? (
                person.inventory.map((el, index) => (
                  <li key={el[index]}>{equipaments[el].name}</li>
                ))
              ) : (
                <p>Nenhuma</p>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContInv;
