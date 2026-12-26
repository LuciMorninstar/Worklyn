import React from "react";

import Image from "next/image";
import profile from "../public/profile.png";

const PostInput = () => {
  return (
    <div className="border border-gray-700 rounded-3xl px-2 py-2">
      {/* 1st section */}
      <div className="flex flex-row gap-2">
        <div className="size-12 rounded-full overflow-hidden bg-green-500">
          <Image
            src={profile}
            width={400}
            height={400}
            alt="profilePic"
            className="w-full h-full  object-cover object-center"
          />
        </div>
        <div className="w-full  border border-gray-700 rounded-3xl lg:px-4 lg:py-2 flex flex-col justify-center ">
          <input
            type="text"
            value="text"
            placeholder="What's on your mind?"
            className="w-full h-full outline-none"
          />
        </div>
      </div>
      {/* 1st section */}

      {/* 2nd section */}
      <div></div>
    </div>
  );
};

export default PostInput;
