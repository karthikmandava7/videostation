import user from "../assets/user.png";
import LeftHeaderPart from "./LeftHeaderPart";

const Header = () => {
  return (
    <div className="flex p-2 items-center">
      <div className="flex items-center w-1/3">
        <LeftHeaderPart />
      </div>
      <div className="w-1/3 flex justify-center">
        <input className="p-2 px-3 bg-black w-full border border-gray-500 rounded-l-3xl hover:border-white" />
        <button className="p-2 px-3 bg-gray-400 bg-opacity-30 rounded-r-3xl border border-gray-500">
          🔍
        </button>
      </div>
      <div className="flex w-1/3 justify-end">
        <img src={user} alt="test" className="w-6 md:w-10" />
      </div>
    </div>
  );
};

export default Header;
