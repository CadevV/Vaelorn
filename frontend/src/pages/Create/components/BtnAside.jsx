import {
  getClassesApi,
  getClassesQueryApi,
  getRacesApi,
  getRacesQueryApi,
} from "../../../services/apiRpg";

const BtnAside = ({ name, setOpenPage, person }) => {
  async function alterPage() {
    if (name === "Raça") {
      const races = await getRacesApi();
      setOpenPage({ name: name, race: races.results });
    } else if(name === "Subraça"){
      const subrace = await getRacesQueryApi(person.race);
      setOpenPage({ name: name, subrace: subrace.subraces });
    } else if (name === "Classe") {
      const classes = await getClassesApi();
      setOpenPage({ name: name, class: classes.results });
    } else if (name === "Subclass") {
      const subclass = await getClassesQueryApi(person.class);
      setOpenPage({ name: name, subclass: subclass.subclasses });
    } else if (name === "Atributos") {
      setOpenPage({ name: name, tabel: true });
    } else if (name === "Magias") {
      setOpenPage({ name: name, magias: true });
    }
  }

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
