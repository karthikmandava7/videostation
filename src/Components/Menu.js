import { useSelector } from "react-redux";

const menuItems = ["Home", "Shorts", "Subscriptions", "Sports", "Podcasts"];

const Menu = () => {
  const isMenuOpen = useSelector((store) => store.appConfig?.isMenuOpen);
  if (!isMenuOpen) return null;
  return (
    <div className="bg-gray-400 bg-opacity-10">
      {menuItems.map((item) => (
        <div key={item} className="px-2 py-1 hover:cursor-pointer">{item}</div>
      ))}
    </div>
  );
};

export default Menu;
