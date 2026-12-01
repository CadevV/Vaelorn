const Button = ({ name }) => {
  return (
    <>
      <button
        className={
          name === "Jogar"
            ? "w-3/4 rounded-lg border-2 border-yellow-500 bg-yellow-400 px-8 py-4 font-bold text-white shadow-lg duration-300 ease-in-out hover:translate-y-2 hover:scale-105 hover:shadow-none"
            : "w-3/4 rounded-lg border-2 border-yellow-500 bg-none px-8 py-4 font-bold text-white shadow-lg duration-300 ease-in-out hover:translate-y-2 hover:scale-105 hover:shadow-none"
        }
      >
        {name}
      </button>
    </>
  );
};

export default Button;
