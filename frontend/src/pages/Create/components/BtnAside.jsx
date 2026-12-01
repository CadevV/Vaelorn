import { useEffect } from "react";
import { getClassesApi, getRacesApi } from "../../../services/apiRpg";

const BtnAside = ({ name, setOpenPage }) => {
  async function alterPage() {
    if (name === "Raça") {
      const races = await getRacesApi();
      setOpenPage({ name: name, race: [races.results] });
    } else if (name === "Classe") {
      const classes = await getClassesApi();
      setOpenPage({ name: name, class: [classes.results] });
    } else if (name === "Atributos") {
      setOpenPage({ name: name });
    }
  }

  useEffect(() => {
    setOpenPage({ name: "Raça" });

    const getRaces = async () => {
      const races = await getRacesApi();
      setOpenPage((prevState) => ({ ...prevState, race: [races.results] }));
    };

    getRaces();
  }, [setOpenPage]);

  return (
    <>
      <li
        onClick={alterPage}
        className="cursor-pointer rounded-2xl border border-yellow-500 p-2 hover:bg-gray-700"
      >
        {name}
      </li>
    </>
  );
};

export default BtnAside;
