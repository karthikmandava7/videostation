import { useEffect, useState } from "react";

const useCommentsData = () => {
  const [data, setData] = useState(null);

  const getData = async () => {
    try {
      const response = await fetch('/comments.json');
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

export default useCommentsData;


