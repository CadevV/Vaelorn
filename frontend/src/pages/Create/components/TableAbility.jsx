import { Minus, Plus } from "lucide-react";
import { useEffect } from "react";

const TableAbility = ({ person, add, setPerson, points, setPoints }) => {
  const attributes = [
    { name: "Força", value: person.attributes.str, key: "str" },
    { name: "Destreza", value: person.attributes.dex, key: "dex" },
    { name: "Constituição", value: person.attributes.con, key: "con" },
    { name: "Inteligência", value: person.attributes.int, key: "int" },
    { name: "Sabedoria", value: person.attributes.wis, key: "wis" },
    { name: "Carisma", value: person.attributes.cha, key: "cha" },
  ];
  useEffect(() => {
    function addBonus() {
      setPerson((prev) => ({
        ...prev,
        attributes: {
          ...prev.attributes,
          [prev.attributes.bonusAttr]:
            prev.attributes[prev.attributes.bonusAttr] + prev.attributes.bonus,
        },
      }));
    }

    addBonus();
  }, [setPerson]);

  const addAttribute = (key) => {
    if (points <= 0 || person.attributes[key] >= 15) {
      return;
    } else if (person.attributes[key] >= 13) {
      if (points < 2) {
        return;
      }

      setPoints((prevPoints) => prevPoints - 2);
    } else {
      setPoints((prevPoints) => prevPoints - 1);
    }

    setPerson((prev) => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        [key]: Math.min(
          17,
          (attributes.find((attr) => attr.key === key).value || 0) + 1,
        ),
      },
    }));
  };

  const removeAttribute = (key) => {
    if (person.attributes[key] <= 8) {
      return;
    }
    if (person.attributes[key] > 13) {
      setPoints((prevPoints) => prevPoints + 2);
    } else {
      setPoints((prevPoints) => prevPoints + 1);
    }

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
              {attr.name}:
              <span className="align-center max-1/4 flex min-w-1/4 justify-center gap-2">
                <span className="flex min-w-1/4 justify-center">
                  {person.attributes[attr.key]}
                </span>
                <span className="flex min-w-1/2 justify-center border-l border-gray-50 text-yellow-500">
                  {person.modifiers[attr.key]}
                </span>
              </span>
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
