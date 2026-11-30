import { useSelector } from "react-redux";
import { SIDE_MENU_ITEMS } from "../utils/constants";
const Menu = () => {
  const isMenuOpen = useSelector((store) => store.appConfig?.isMenuOpen);
  return (
    <div
      className={`bg-gray-400 bg-opacity-10 transition-all duration-200 h-screen overflow-hidden
        ${isMenuOpen ? "w-48" : "w-0"}`}
    >
      {SIDE_MENU_ITEMS.map((item) => (
        <div key={item} className="px-2 py-1 hover:cursor-pointer">
          {item}
        </div>
      ))}
    </div>
  );
};

export default Menu;
