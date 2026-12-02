import { useSelector } from "react-redux";
import { SIDE_MENU_ITEMS } from "../utils/constants";
import { Link } from "react-router";
const Menu = () => {
  const isMenuOpen = useSelector((store) => store.appConfig?.isMenuOpen);
  return (
    <div
      className={`bg-gray-400 bg-opacity-10 transition-all duration-200 h-screen overflow-hidden
        ${isMenuOpen ? "w-48" : "w-0"}`}
    >
      {SIDE_MENU_ITEMS.map((item) => (
        <Link to={item.path}>
        <div
          key={item?.name}
          className="text-sm p-2 hover:cursor-pointer hover:bg-gray-400 hover:bg-opacity-10"
        >
          {item?.name}
        </div>
        </Link>
      ))}
    </div>
  );
};

export default Menu;
