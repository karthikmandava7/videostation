import user from "../assets/user.png";
import LeftHeaderPart from "./LeftHeaderPart";
import SearchBar from "./SearchBar";

const Header = () => {
  return (
    <div className="flex p-2 items-center">
      <div className="flex items-center w-1/3">
        <LeftHeaderPart />
      </div>
      <div className="w-1/3">
        <SearchBar />
      </div>
      <div className="flex w-1/3 justify-end">
        <img src={user} alt="test" className="w-6 md:w-10" />
      </div>
    </div>
  );
};

export default Header;
