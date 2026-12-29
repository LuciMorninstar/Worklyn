import {
  ArrowRight,
  Briefcase,
  Locate,
  LocateFixedIcon,
  LocateIcon,
  LocationEdit,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface RecommendedJobs {
  companyLogo: string;
  companyName: string;
  location: string;
  locationType: "REMOTE" | "ONSITE" | "HYBRID";
  jobTitle: string;
}
const recommendedJobs: RecommendedJobs[] = [
  {
    companyLogo: "/profile.png",
    companyName: "TechNova Labs",
    location: "Siddharthanagar",
    locationType: "REMOTE",
    jobTitle: "Front End Developer",
  },
  {
    companyLogo: "/profile.png",
    companyName: "NextGen Technologies",
    location: "Kathmandu",
    locationType: "ONSITE",
    jobTitle: "Full Stack Developer",
  },
  {
    companyLogo: "/profile.png",
    companyName: "DesignFlow Studio",
    location: "Pokhara",
    locationType: "REMOTE",
    jobTitle: "UI/UX Designer",
  },
];

const RecommendedJobs = () => {
  return (
    <div className="bg-primary-color border border-gray-300 rounded-3xl p-4 flex flex-col gap-4 overflow-y-auto">
      <h3 className="flex flex-row items-center gap-4 font-semibold">
        <Briefcase className="text-fourth-color" />
        <span>Recommended Jobs</span>
      </h3>
      {/* recommended jobs  */}
      <div className="flex flex-col gap-2">
        {recommendedJobs.map((job, i) => (
          <div key={job?.companyName} className="flex flex-row gap-3">
            <span className=" rounded-2xl overflow-hidden">
              <Image
                src={job?.companyLogo}
                width={60}
                height={60}
                alt="companyLogo"
                className="w-16 h-16 object-cover object-center rounded-2xl border border-gray-200 p-2 "
              />
            </span>

            <div className="flex flex-col gap-0">
              <h5 className="font-semibold">{job?.jobTitle}</h5>
              <span>{job?.companyName}</span>
              <p>{job?.locationType}</p>
              <span className="flex flex-row items-center gap-1">
                <LocateFixedIcon className="text-green-400" />
                <p>{job?.location}</p>
              </span>
            </div>
          </div>
        ))}
      </div>
      {/* recommended jobs  */}
      <Link
        href={`/view-all-jobs`}
        className="text-fourth-color w-full flex flex-row justify-center gap-2 items-center font-semibold"
      >
        <span>View All Jobs</span>
        <ArrowRight />
      </Link>
    </div>
  );
};

export default RecommendedJobs;
