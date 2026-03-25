const Loading = () => {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <div className="flex gap-10 px-4 py-8 md:p-10 justify-center w-full">
      {" "}
      <div
        className={`w-full hidden md:flex md:w-80 text-black h-[300px] bg-white/50 backdrop-blur-lg md:bg-white drop-shadow-lg border border-black/10 md:top-24 md:rounded-lg  flex-col fixed md:sticky top-30 md:top-0 inset-0 items-start gap-8 p-6 `}
      ></div>
      <div className="grid grid-cols-2 md:flex items-center w-full  gap-6 flex-wrap">
        {arr.map((i) => (
          <div key={i} className="border rounded-lg md:w-60 h-80"></div>
        ))}
      </div>
    </div>
  );
};

export default Loading;
