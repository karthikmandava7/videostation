import ButtonTags from "./ButtonTags";
import { Outlet } from "react-router";

const HomeBody = () => {
  return (
    <div className="flex-1 min-w-0 flex flex-col">
      <ButtonTags />
      <Outlet />
    </div>
  );
};

export default HomeBody;
