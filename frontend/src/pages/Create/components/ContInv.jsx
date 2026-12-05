const ContInv = ({ person }) => {
  return (
    <>
      <div>
        <h2>Proficiencias</h2>
        <div className="min-h-30 w-1/3 rounded-lg border p-2">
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
      </div>

      <div>
        <h2>Teste Resistencia</h2>
        <div className="min-h-30 w-1/3 rounded-lg border p-2">
          <ul className="flex flex-col justify-center">
            {person.saveTest.length > 0 ? (
              person.saveTest.map((el) => (
                <li key={el.index}>{el.name} : {el.bonus}</li>
              ))
            ) : (
              <p>Nenhuma</p>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};

export default ContInv;
