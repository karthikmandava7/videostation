import { useSelector } from "react-redux";

const menuItems = ["Home", "Shorts", "Subscriptions", "Sports", "Podcasts"];

const Menu = () => {
  const isMenuOpen = useSelector((store) => store.appConfig?.isMenuOpen);
  return (
    <div
      className={`bg-gray-400 bg-opacity-10 transition-transform duration-300  h-screen
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      {menuItems.map((item) => (
        <div key={item} className="px-2 py-1 hover:cursor-pointer">
          {item}
        </div>
      ))}
    </div>
  );
};

export default Menu;
