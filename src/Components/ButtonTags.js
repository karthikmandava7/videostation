import { useState } from "react";
import { HOME_BODY_TAGS } from "../utils/constants";

const ButtonTags = () => {
  const [selectedTag, setSelectTag] = useState(HOME_BODY_TAGS[0]);

  return (
    <div className="min-w-0 overflow-x-auto no-scrollbar h-8">
      <div className="flex">
        {HOME_BODY_TAGS.map((item) => (
          <div
            key={item}
            className={`p-1 px-2 mx-1 rounded-md whitespace-nowrap shrink-0 cursor-pointer text-sm ${selectedTag === item ? "bg-white text-black" : "bg-gray-500 text-white bg-opacity-40"}`}
          >
            <button onClick={() => setSelectTag(item)}>{item}</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ButtonTags;
