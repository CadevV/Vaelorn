import Button from "./components/Button";
import logoVaelorn from "../../assets/logoVaelorn.png";

const StartPage = () => {
  return (
    <>
      <div className="flex h-screen w-full items-center justify-center max-md:flex-col">
        <div className="flex h-full min-w-1/2 flex-col items-center justify-center">
          <picture className="flex min-h-1/3 min-w-full items-end justify-center m-2">
            <img src={logoVaelorn} alt="Logo Vaelorn" />
          </picture>
        </div>

        <div className="flex h-full min-w-1/2 items-center justify-center">
          <div className="flex h-6/7 min-w-4/5 flex-col items-center rounded-2xl bg-gray-400 shadow-2xl shadow-gray-900 max-md:h-full">
            <h2 className="text-3xl font-bold text-gray-50 uppercase m-4">
              Vae<span className="text-yellow-500">lorn</span>
            </h2>
            <div className="flex h-1/2 w-full flex-col items-center gap-4">
              <Button name="Jogar" />
              <Button name="Carregar Jogo" />
              <Button name="Configurações" />
              <Button name="Sair" />
            </div>

            <p className="text-red-50 flex items-end h-full m-2">
              Vaelorn - 0.0.1 - Desenvolvido por <span className="text-yellow-700"> CadevV</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default StartPage;
