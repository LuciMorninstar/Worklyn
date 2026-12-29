import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ExploreOpportunities = () => {
  return (
    <div className="relative w-full h-[200px] lg:h-[350px]  lg:rounded-3xl bg-red-500 overflow-hidden">
      <Image
        src="/opportunities.jpeg"
        width={1200}
        height={200}
        alt="opportunities"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute top-0 w-full  h-full flex flex-col justify-center gap-5 px-10">
        <h1 className="font-bold">
          Build. Connect. <span className="text-fourth-color">Grow</span> .
        </h1>
        <p className="text-md font-md">
          Your professional journey, all in one place.
        </p>
        <Link
          href="/profile"
          className="w-max flex flex-row gap-2 bg-fourth-color text-gray-200 rounded-3xl px-5 py-3 text-md"
        >
          <div className="flex flex-row gap-2 items-center justify-center ">
            <span className="text-md">Explore Opportunities</span>
            <ArrowRight className="text-gray-200" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ExploreOpportunities;
