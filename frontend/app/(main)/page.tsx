import ExploreOpportunities from "@/components/ExploreOpportunities";
import Post from "@/components/Post";
import PostInput from "@/components/PostInput";
import RecommendedJobs from "@/components/RecommendedJobs";
import React from "react";

const HomePage = () => {
  return (
    <div className="flex flex-col gap-2  ">
      <ExploreOpportunities />
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-4">
        <div className="flex flex-col gap-2 col-span-8 ">
          <PostInput />
          <Post />
        </div>
        <div className=" hidden lg:block lg:col-span-4">
          <RecommendedJobs />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
