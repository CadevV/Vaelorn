import { X } from "lucide-react";
import { motion } from "motion/react";

const Modal = ({ modal, setModal }) => {
  return (
    <>
      <div className="bg-opacity-50 fixed inset-0 z-50 flex h-screen w-full items-center justify-center backdrop-blur-lg">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="relative flex h-3/4 w-1/2 flex-col items-center justify-center rounded-2xl bg-gray-500 shadow-2xl shadow-gray-900"
        >
          <button
            onClick={() => setModal({ nome: "", open: false })}
            className="absolute top-4 right-4 flex items-center justify-center rounded-full border-2 border-yellow-700 p-1"
          >
            <X className="cursor-pointer text-yellow-500" />
          </button>

          <h2 className="m-4 text-3xl font-bold text-gray-50 uppercase">
            {modal.nome}
          </h2>
          <p>Em Breve</p>
        </motion.div>
      </div>
    </>
  );
};

export default Modal;
