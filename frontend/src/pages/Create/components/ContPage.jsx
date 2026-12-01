const ContPage = ({ openPage, setPerson }) => {
    function selectRace(raceSelect) {
        setPerson((prev) => ({ ...prev, race: raceSelect }));
        console.log("Raça selecionada:", raceSelect);
    }
    function selectClass(classSelect) {
        setPerson((prev) => ({ ...prev, class: classSelect }));
        console.log("Classe selecionada:", classSelect);
    }

  return (
    <>
      <div className="flex-1 p-4">
        <h2 className="text-xl font-bold">{openPage.name}</h2>
        {openPage.race ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {openPage.race[0].map((race) => (
              <li
                key={race.index}
                className="aspect-square h-1/5 w-1/5 rounded-lg p-2 hover:bg-gray-700 flex justify-center items-center cursor-pointer bg-gray-300 text-gray-900 border border-yellow-500"
                onClick={() => selectRace(race.name)}
              >
                {race.name}
              </li>
            ))}
          </ul>
        ) : openPage.class ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {openPage.class[0].map((classe) => (
              <li
                key={classe.index}
                className="aspect-square h-1/5 w-1/5 rounded-lg p-2 hover:bg-gray-700 flex justify-center items-center cursor-pointer bg-gray-300 text-gray-900 border border-yellow-500"
                onClick={() => selectClass(classe.name)}
              >
                {classe.name}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
};

export default ContPage;
