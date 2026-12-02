import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const TableAbility = ({ person, add, setPerson }) => {
  const attributes = [
    { name: "Força", key: "strength" },
    { name: "Destreza", key: "dexterity" },
    { name: "Constituição", key: "constitution" },
    { name: "Inteligência", key: "intelligence" },
    { name: "Sabedoria", key: "wisdom" },
    { name: "Carisma", key: "charisma" },
  ];

  const [points, setPoints] = useState(27);

  const addAttribute = (key) => {
    if (points < 0 || person.attributes[key] >= 15) {
      return;
    } else {
      setPoints((prevPoints) => prevPoints - 1);
    }
    setPerson((prev) => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        [key]: Math.min(15, (prev.attributes[key] || 0) + 1),
      },
    }));
  };

  const removeAttribute = (key) => {
    if (person.attributes[key] <= 8) {
      return;
    }
    setPoints((prevPoints) => prevPoints + 1);
    setPerson((prev) => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        [key]: Math.max(8, (prev.attributes[key] || 0) - 1),
      },
    }));
  };

  return (
    <>
      <div className="flex w-3/4 flex-col flex-wrap">
        {attributes.map((attr) => (
          <div key={attr.key} className="flex w-full justify-between">
            <p className="flex w-full justify-between border border-gray-500 p-2">
              {attr.name}: <span>{person.attributes[attr.key]}</span>
            </p>
            {add && (
              <>
                <button
                  className="ml-2 rounded-lg p-1 hover:bg-gray-700"
                  onClick={() => addAttribute(attr.key)}
                >
                  <Plus />
                </button>

                <button
                  className="ml-2 rounded-lg p-1 hover:bg-gray-700"
                  onClick={() => removeAttribute(attr.key)}
                >
                  <Minus />
                </button>
              </>
            )}
          </div>
        ))}
        {add && <p>Pontos restantes: {points}</p>}
      </div>
    </>
  );
};

export default TableAbility;
