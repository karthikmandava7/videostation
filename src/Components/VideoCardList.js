import usePlayListData from "../hooks/usePlayListData";
import VideoCard from "./VideoCard";

const VideoCardList = () => {
  const { data } = usePlayListData();

  return (
    <div className="flex flex-wrap">
      {data?.items &&
        data?.items.map((video) => <VideoCard key={video?.id} info={video} />)}
    </div>
  );
};

export default VideoCardList;
