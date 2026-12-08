import React, { useState } from "react";
import { USER_AVATAR } from "../utils/constants";

const Comment = ({ comment }) => {
  const [showReplies, setShowReplies] = useState(false);
  const isCommentHasReplies = comment?.replies
    ? Array.isArray(comment?.replies) && comment?.replies.length > 0
    : false;
  return (
    <div className="mb-2">
      <div className="flex gap-2">
        <img
          className="w-8 aspect-auto"
          src={USER_AVATAR}
          alt="logo"
        />
        <div>{comment?.user}</div>
      </div>
      <p className="ml-8" key={comment?.id}>
        {comment?.text}
      </p>
      {isCommentHasReplies ? (
        <div>
          <button
            className={`ml-8 text-sm ${showReplies ? "text-green-600" : "text-blue-500"}`}
            onClick={() => setShowReplies(!showReplies)}
          >
            {showReplies ? "Hide Repleis" : "Show Replies"}
          </button>
          {showReplies && (
            <div className="ml-8 bg-gray-100 bg-opacity-10">
              {comment?.replies?.map((nestedComment) => (
                <Comment key={nestedComment?.id} comment={nestedComment} />
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default Comment;
