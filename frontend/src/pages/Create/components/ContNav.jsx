const ContNav = ({ menu, menuPreview }) => {
  return (
    <>
      <div className="flex h-full w-full items-center justify-center">
        <ul className="flex w-full flex-col gap-4">
          {menuPreview.map((el) => (
            <li
              key={el.name}
              onClick={() => menu(el.name)}
              className="flex cursor-pointer justify-center rounded-xl border bg-yellow-950 p-1 shadow-sm shadow-amber-50 transition duration-200 hover:translate-y-1 hover:shadow-none"
            >
              {el.name}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ContNav;
