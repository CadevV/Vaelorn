import { Plus } from "lucide-react";

const TableAbility = ({ person, add}) => {
  const attributes = [
    { name: "Força", key: "strength" },
    { name: "Destreza", key: "dexterity" },
    { name: "Constituição", key: "constitution" },
    { name: "Inteligência", key: "intelligence" },
    { name: "Sabedoria", key: "wisdom" },
    { name: "Carisma", key: "charisma" },
  ];

  return (
    <>
      <div className="flex w-3/4 flex-col flex-wrap">
        {attributes.map((attr) => (
          <div key={attr.key} className="flex w-full justify-between">
            <p className="flex w-full justify-between border border-gray-500 p-2">
              {attr.name}: <span>{person.attributes[attr.key]}</span>
            </p>
            {add && (
              <button className="ml-2 rounded-lg p-1 hover:bg-gray-700">
                <Plus />
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default TableAbility;
