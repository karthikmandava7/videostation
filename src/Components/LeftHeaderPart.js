import headerLogo from "../assets/header_logo.png";
import menu from "../assets/ham_menu.png";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../store/configSlice";

const LeftHeaderPart = () => {
  const dispatch = useDispatch();
  const onClickMenu = () => {
    dispatch(toggleMenu());
  };
  return (
    <>
      {" "}
      <div
        className="p-2 rounded-full hover:bg-gray-400 hover:cursor-pointer"
        onClick={onClickMenu}
      >
        <img src={menu} alt="test" className="h-4 md:h-5" />
      </div>
      <img src={headerLogo} alt="test" className="w-24 md:w-32" />
    </>
  );
};

export default LeftHeaderPart;
