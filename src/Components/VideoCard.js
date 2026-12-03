import { Link } from "react-router";
import viewCount from "../utils/viewCount";

const VideoCard = ({ info }) => {
  const { snippet, statistics } = info;
  const { thumbnails } = snippet;
  return (
    <div className="w-full md:w-80 my-0 cursor-pointer hover:bg-red-300 p-4 hover:p-0 hover:bg-opacity-15 hover:rounded-xl">
      <Link to={"/watch?v=" + info.id} state={snippet}>
        <img
          className="w-full aspect-video object-cover"
          src={thumbnails?.high?.url}
          alt="logo"
        />
        <h1 className="text-base mt-2 line-clamp-2">
          {snippet?.localized?.title}
        </h1>
        <div className="flex gap-2">
          <h2 className="text-sm mt-2">{snippet?.channelTitle}</h2>
          {statistics?.viewCount ? (
            <h2 className="text-sm mt-2">{viewCount(statistics?.viewCount)}</h2>
          ) : null}
        </div>
      </Link>
    </div>
  );
};

export default VideoCard;
