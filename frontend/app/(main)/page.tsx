import ExploreOpportunities from "@/components/ExploreOpportunities";
import Post from "@/components/Post";
import PostInput from "@/components/PostInput";
import React from "react";

const HomePage = () => {
  return (
    <div className="flex flex-col gap-2  ">
      <ExploreOpportunities />
      <PostInput />
      <Post />
    </div>
  );
};

export default HomePage;
