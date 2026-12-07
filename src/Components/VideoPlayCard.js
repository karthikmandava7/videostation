import { useState } from "react";
import { useLocation } from "react-router";
import { useSearchParams } from "react-router";
import CommentsView from "./CommentsView";

const VideoPlayCard = () => {
  const [searchParams] = useSearchParams();
  const [showMore, setShowMore] = useState(false);
  const location = useLocation();

  const videoURL =
    "https://www.youtube.com/embed/" +
    searchParams.get("v") +
    "?autoplay=1&mute=1";
  return (
    <div className="p-3 w-[70%]">
      <iframe
        className="w-[100%] aspect-video"
        src={videoURL}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
      <h1 className="text-xl mt-2">{location.state?.localized?.title}</h1>
      <h2 className="text-sm mt-2">{location.state?.channelTitle}</h2>
      <div className="mt-3 bg-[#242424] p-2 rounded-lg">
        <p className={showMore ? "" : "line-clamp-3"}>
          {location.state?.localized?.description}
        </p>
        <button
          className="font-semibold mt-2 hover:text-gray-300"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show less" : "Show more"}
        </button>
      </div>
      <CommentsView/>
    </div>
  );
};

export default VideoPlayCard;
