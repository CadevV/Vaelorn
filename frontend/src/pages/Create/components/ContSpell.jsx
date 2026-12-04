import { useEffect } from "react";

const ContSpell = ({ person }) => {
  useEffect(() => console.log(person), [person]);

  return (
    <>
      {Object.entries(person.spell).map(([tipo, spells]) => (
        <div key={tipo}>
          <div className="flex">
            <h3>{tipo}: </h3>

            {Object.entries(spells).map(([index, name]) => (
              <p key={index}> {name},</p>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default ContSpell;
