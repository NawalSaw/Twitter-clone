import React, { useState } from "react";
import Posts from "../../components/common/Posts";
import { FaRegBookmark } from "react-icons/fa6";

const Bookmark = () => {
  const feedType = "bookmarks";

  return (
    <>
      <div className="w-full">
        <div className="border-b border-slate-200 flex items-center p-5">
          <p className="text-md font-bold w-full text-start">Bookmarks</p>
          <FaRegBookmark className="w-5 h-5 text-black" />
        </div>
        <div className="w-full mt-10">
          <Posts feedType={feedType} />
        </div>
      </div>
    </>
  );
};

export default Bookmark;
