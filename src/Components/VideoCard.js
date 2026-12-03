import { Link } from "react-router";
import viewCount from "../utils/viewCount";

const VideoCard = ({ info }) => {
  const { snippet, statistics } = info;
  const { thumbnails } = snippet;
  return (
    <Link to={"/watch?v=" + info.id} state={snippet}>
      <div className="w-80 mx-1 my-0 cursor-pointer hover:bg-red-300 p-2 hover:bg-opacity-15 hover:rounded-md">
        <img src={thumbnails?.high?.url} alt="logo" />
        <h1 className="text-base mt-2 line-clamp-2">
          {snippet?.localized?.title}
        </h1>
        <div className="flex gap-2">
          <h2 className="text-sm mt-2">{snippet?.channelTitle}</h2>
          {statistics?.viewCount ? (
            <h2 className="text-sm mt-2">{viewCount(statistics?.viewCount)}</h2>
          ) : null}
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
