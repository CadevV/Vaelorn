import { Link } from "react-router-dom";

const Button = ({ name, onclick, setModal }) => {
  function handleClick() {
    if (onclick === "Sair") {
      alert("Saindo do jogo... (em Breve)");
    } else if (onclick === "Configuracoes") {
      setModal({nome: "Configuracoes", open: true});
    } else {
      setModal({nome: "Carregar Jogo", open: true});
    }
  }

  return (
    <>
      {name === "Jogar" ? (
        <Link
          className="flex w-3/4 justify-center rounded-lg border-2 border-yellow-500 bg-yellow-400 px-8 py-4 font-bold text-white shadow-lg duration-300 ease-in-out hover:translate-y-2 hover:scale-105 hover:shadow-none"
          to="/create"
        >
          {name}
        </Link>
      ) : (
        <button
          onClick={handleClick}
          className="w-3/4 rounded-lg border-2 border-yellow-500 bg-none px-8 py-4 font-bold text-white shadow-lg duration-300 ease-in-out hover:translate-y-2 hover:scale-105 hover:shadow-none"
        >
          {name}
        </button>
      )}
    </>
  );
};

export default Button;
