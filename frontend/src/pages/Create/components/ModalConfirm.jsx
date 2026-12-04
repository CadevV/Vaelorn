import { motion } from "motion/react";

const ModalConfirm = () => {
  return (
    <>
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "auto" }}
        exit={{ height: 0 }}
        className="w-1/2 rounded-2xl bg-gray-950 shadow-xl shadow-yellow-500"
      >
        <div className="flex justify-center rounded-tl-2xl rounded-tr-2xl border-b bg-yellow-950 p-2 shadow-sm shadow-yellow-500">
          <h2>Confirmação de Criação</h2>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex h-full flex-col p-2"
        >
          <div className="flex flex-1 flex-col p-1">
            <label htmlFor="name" className="text-center">
              Entre com o nome
            </label>
            <input type="text" name="name" className="border-b p-1 outline-0" />
          </div>

          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0}} className="flex items-center justify-center p-2">
            <button className="rounded-3xl bg-amber-950 p-2 shadow-sm shadow-white">Confirmar</button>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default ModalConfirm;
