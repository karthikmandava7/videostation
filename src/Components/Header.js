import headerLogo from "../assets/header_logo.png";
import menu from "../assets/ham_menu.png";
import user from "../assets/user.png";

const Header = () => {
  return (
    <div className="flex p-2 items-center">
      <div className="flex items-center w-1/3">
        <img src={menu} alt="test" className="h-4 md:h-5 hover:cursor-pointer" />
        <img src={headerLogo} alt="test" className="w-24 md:w-32" />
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
