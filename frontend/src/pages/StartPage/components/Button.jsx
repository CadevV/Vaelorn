const Button = ({name}) => {
  return (
    <>
      <button className="w-3/4 rounded-lg bg-blue-500 px-4 py-2 font-bold text-white shadow-lg duration-300 ease-in-out hover:translate-y-2 hover:scale-105 hover:bg-blue-700 hover:shadow-none">
        {name}
      </button>
    </>
  );
};

export default Button;
