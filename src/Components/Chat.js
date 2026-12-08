import React from "react";
import { USER_AVATAR } from "../utils/constants";

const Chat = ({ chat }) => {
  return (
    <div className="flex gap-1 mt-2 items-center">
      <img
        className="w-6 aspect-auto rounded-full"
        src={USER_AVATAR}
        alt="logo"
      />
      <h2 className="font-medium">{chat?.user}</h2>
      <p className="text-sm">{chat?.msg}</p>
    </div>
  );
};

export default Chat;
