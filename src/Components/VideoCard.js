import { Link } from "react-router";

const VideoCard = ({ info }) => {
  const { snippet } = info;
  const { thumbnails } = snippet;
  // console.log(info);
  return (
    <Link to={"/watch?v=" + info.id} state={snippet}>
      <div className="w-80 mx-1 my-0 cursor-pointer hover:bg-red-300 p-2 hover:bg-opacity-15 hover:rounded-md">
        <img src={thumbnails?.high?.url} alt="logo" />
      </div>
    </Link>
  );
};

export default VideoCard;
