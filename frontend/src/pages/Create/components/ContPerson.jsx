import TableAbility from "./TableAbility";

const ContPerson = ({ person }) => {
  return (
    <>
      <div className="flex justify-between gap-2">
        <div className="flex flex-col gap-2">
          <h3>Raça: {person.race ? person.race : "Nenhuma"}</h3>
          <h3>Classe: {person.class ? person.class : "Nenhuma"}</h3>
        </div>

        <div className="flex w-1/2 flex-col items-end gap-2">
          <h3>Nível: {person.level}</h3>
            <TableAbility person={person} />
        </div>
      </div>

      <button className="mt-auto rounded-lg border border-yellow-500 p-3 hover:bg-gray-700">
        Criar Personagem
      </button>
    </>
  );
};

export default ContPerson;
