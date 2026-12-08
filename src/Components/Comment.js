import React, { useState } from "react";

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
          src="https://yt3.ggpht.com/bQxeArwRAm6KzlPvLjvKwqVltjq45nJdla3m8Tdnp0Mhu0oXcOjzgmuQTbX1fxYXJFkABEIWRg=s88-c-k-c0x00ffffff-no-rj"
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
