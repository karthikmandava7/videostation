import React, { useEffect } from "react";
import Chat from "./Chat";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../store/liveChatSlice";
import { getRandomMessage, getRandomName } from "../utils/helper";

const LiveChatWindow = () => {
  const dispatch = useDispatch();
  const liveChat = useSelector((store) => store.liveChat.messages);
  useEffect(() => {
    const timer = setInterval(() => {
      dispatch(addMessage({ user: getRandomName(), msg: getRandomMessage() }));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h2 className="font-semibold">{"Live Chat"}</h2>
      {liveChat.map((chat, index) => (
        <Chat key={index} chat={chat} />
      ))}
    </div>
  );
};

export default LiveChatWindow;
