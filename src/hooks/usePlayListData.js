import { useEffect, useState } from "react";
// import { POPULAR_VIDEOS } from "../utils/constants";

const usePlayListData = () => {
  const [data, setData] = useState(null);

  const getData = async () => {
    try {
      //const response = await fetch(POPULAR_VIDEOS);
      const response = await fetch('/tempData.json');
      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }
      const result = await response.json();
      setData(result);
    } catch (error) {}
  };

  useEffect(() => {
    getData();
  }, []);

  return { data };
};

export default usePlayListData;
