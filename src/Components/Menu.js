const menuItems = ["Home", "Shorts", "Subscriptions", "Sports", "Podcasts"];

const Menu = () => {
  return (
    <div className="bg-gray-400 bg-opacity-10">
      {menuItems.map((item) => (
        <div className="px-2 py-1 hover:cursor-pointer">{item}</div>
      ))}
    </div>
  );
};

export default Menu;
