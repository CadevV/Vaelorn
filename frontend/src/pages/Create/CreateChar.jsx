import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BtnAside from "./components/BtnAside";
import ContPage from "./components/ContPage";
import { getRacesApi } from "../../services/apiRpg";

const CreateChar = () => {
  const [openPage, setOpenPage] = useState({
    name: "Raça",
    race: [],
    class: [],
  });
  const [btns, setBtns] = useState([
    { name: "Raça" },
    { name: "Classe" },
    { name: "Atributos" },
  ]);
  const [person, setPerson] = useState({
    name: "",
    race: "",
    level: 1,
    class: "",
    attributes: {
      strength: 0,
      dexterity: 0,
      constitution: 0,
      intelligence: 0,
      wisdom: 0,
      charisma: 0,
    },
  });

  useEffect(() => {
    const getRaces = async () => {
      const races = await getRacesApi();
      setOpenPage((prevState) => ({ ...prevState, race: races.results }));
    };

    getRaces();
  }, [setOpenPage]);

  return (
    <>
      <Link
        to={"/"}
        className="absolute top-2 right-2 rounded-lg border border-gray-50 p-2 hover:bg-gray-700"
      >
        <X className="text-yellow-500" />
      </Link>
      <div className="flex h-screen w-screen items-center justify-center gap-2 p-2 text-gray-50 max-md:flex-col">
        <div className="flex h-3/4 w-1/2 rounded-lg border shadow-md shadow-yellow-500">
          <aside className="w-1/4 border-r p-2">
            <ul className="flex flex-col gap-2">
              {btns.map((btn) => (
                <BtnAside
                  key={btn.name}
                  name={btn.name}
                  setOpenPage={setOpenPage}
                />
              ))}
            </ul>
          </aside>

          <div className="flex w-3/4 flex-col p-1">
            <ContPage
              openPage={openPage}
              setPerson={setPerson}
              setBtns={setBtns}
            />
          </div>
        </div>

        <div className="flex h-3/4 w-1/2 flex-col rounded-lg border p-2 shadow-md shadow-yellow-500">
          {
            <>
              <h3>Raça: {person.race ? person.race : "Nenhuma"}</h3>
              <h3>Classe: {person.class ? person.class : "Nenhuma"}</h3>
            </>
          }

          <button className="mt-auto rounded-lg border border-yellow-500 p-3 hover:bg-gray-700">
            Criar Personagem
          </button>
        </div>
      </div>
    </>
  );
};
export default CreateChar;
