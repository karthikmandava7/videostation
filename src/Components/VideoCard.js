const VideoCard = ({ info }) => {
  const { snippet } = info;
  const { thumbnails } = snippet;
  return (
    <div className="w-80 m-2 cursor-pointer hover:bg-red-300 p-3 hover:bg-opacity-15 hover:rounded-md">
      <img src={thumbnails?.high?.url} alt="logo" />
    </div>
  );
};

export default VideoCard;
