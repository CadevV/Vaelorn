import { Plus } from "lucide-react";

const TableAbility = ({ person, add, setAdd }) => {
  return (
    <>
      <div className="flex w-3/4 flex-col flex-wrap">
        <div className="flex w-full justify-between">
          <p className="flex w-full justify-between border border-gray-500 p-2">
            Força: <span>{person.attributes.strength}</span>
          </p>
          {add && (
            <button className="ml-2 rounded-lg p-1 hover:bg-gray-700">
              <Plus />
            </button>
          )}
        </div>

        <div className="flex w-full justify-between">
          <p className="flex w-full justify-between border border-gray-500 p-2">
            Destreza: <span>{person.attributes.dexterity}</span>
          </p>
          {add && (
            <button className="ml-2 rounded-lg p-1 hover:bg-gray-700">
              <Plus />
            </button>
          )}
        </div>

        <div className="flex w-full justify-between">
          <p className="flex w-full justify-between border border-gray-500 p-2">
            Constituição: <span>{person.attributes.constitution}</span>
          </p>
          {add && (
            <button className="ml-2 rounded-lg p-1 hover:bg-gray-700">
              <Plus />
            </button>
          )}
        </div>
        <div className="flex w-full justify-between">
          <p className="flex w-full justify-between border border-gray-500 p-2">
            Inteligência: <span>{person.attributes.intelligence}</span>
          </p>
          {add && (
            <button className="ml-2 rounded-lg p-1 hover:bg-gray-700">
              <Plus />
            </button>
          )}
        </div>

        <div className="flex w-full justify-between">
          <p className="flex w-full justify-between border border-gray-500 p-2">
            Sabedoria: <span>{person.attributes.wisdom}</span>
          </p>
          {add && (
            <button className="ml-2 rounded-lg p-1 hover:bg-gray-700">
              <Plus />
            </button>
          )}
        </div>
        <div className="flex w-full justify-between">
          <p className="flex w-full justify-between border border-gray-500 p-2">
            Carisma: <span>{person.attributes.charisma}</span>
          </p>
          {add && (
            <button className="ml-2 rounded-lg p-1 hover:bg-gray-700">
              <Plus />
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default TableAbility;
