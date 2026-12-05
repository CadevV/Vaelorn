import { useEffect } from "react";

const ContSpell = ({ person }) => {
  useEffect(() => console.log(person), [person]);

  return (
    <>
      {Object.entries(person.spell).map(([tipo, spells]) => (
        <div key={tipo}>
          <div className="flex flex-col gap-2 items-center">
            <h3>{tipo} </h3>

            <div className="flex gap-2">
              {Object.entries(spells).map(([index, name]) => (
                <p key={index} className="p-2 border rounded-lg"> {name}</p>
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default ContSpell;
