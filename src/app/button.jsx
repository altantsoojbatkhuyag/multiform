export function Btn({ onClick }) {
  return (
    <div>
      <button
        onClick={onClick}
        className="flex flex-1 items-center justify-center w-104 h-11 mt-30 rounded-md bg-[#121316] text-white transition-all duration-300 hover:opacity-80"
      >
        Continue 1/3
        <span className="h-6 w-6 mt-3 ml-2.5">
          <img src="./Vector.png" alt="" />
        </span>
      </button>
    </div>
  );
}
