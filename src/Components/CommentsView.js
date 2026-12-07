import React from "react";
import useCommentsData from "../hooks/useCommentsData";
import Comment from "./Comment";

const CommentsView = () => {
  const { data } = useCommentsData();
  return (
    <div>
      <div className="my-2 font-semibold text-xl">{"Comments"}</div>
      {data &&
        data.map((comment) => <Comment key={comment?.id} comment={comment}/>)}
    </div>
  );
};

export default CommentsView;
