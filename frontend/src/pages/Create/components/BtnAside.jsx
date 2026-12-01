import { useEffect } from "react";

const BtnAside = ({ name, setOpenPage }) => {
    function alterPage() {
        setOpenPage({name: name});
    }

    useEffect(() => {
        setOpenPage({name: "Raça"});
    }, [setOpenPage]);


  return (
    <>
      <li onClick={alterPage} className="cursor-pointer rounded-2xl border border-yellow-500 p-2 hover:bg-gray-700">
        {name}
      </li>
    </>
  );
};

export default BtnAside;
