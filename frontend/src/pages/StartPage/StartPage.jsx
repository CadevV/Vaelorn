import Button from "./components/Button";
import logoVaelorn from "../../assets/logoVaelorn.png";
import { AnimatePresence } from "motion/react";
import Modal from "./components/Modal";
import { useState } from "react";

const StartPage = () => {
  const [openModal, setOpenModal] = useState({ nome: "", open: false });

  return (
    <>
      <div className="flex h-screen w-full items-center justify-center max-md:flex-col">
        <div className="flex h-full min-w-1/2 flex-col items-center justify-center">
          <picture className="m-2 flex min-h-1/3 min-w-full items-end justify-center">
            <img src={logoVaelorn} alt="Logo Vaelorn" />
          </picture>
        </div>

        <div className="flex h-full min-w-1/2 items-center justify-center">
          <div className="flex h-6/7 min-w-4/5 flex-col items-center rounded-2xl bg-gray-300 shadow-2xl shadow-gray-900 max-md:h-full">
            <h2 className="m-4 text-3xl font-bold text-gray-50 uppercase">
              Vae<span className="text-yellow-500">lorn</span>
            </h2>
            <div className="flex h-1/2 w-full flex-col items-center gap-4">
              <Button name="Jogar" />
              <Button
                name="Carregar Jogo"
                onclick={"Carregarjogo"}
                setModal={setOpenModal}
              />
              <Button
                name="Configurações"
                onclick={"Configuracoes"}
                setModal={setOpenModal}
              />
              <Button name="Sair" onclick={"Sair"} />
            </div>

            <p className="m-2 flex h-full items-end text-gray-500">
              Vaelorn - v0.1.0 - Desenvolvido por -{" "}
              <span className="text-yellow-700"> CadevV </span>
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {openModal.open && <Modal modal={openModal} setModal={setOpenModal} />}
      </AnimatePresence>
    </>
  );
};

export default StartPage;
