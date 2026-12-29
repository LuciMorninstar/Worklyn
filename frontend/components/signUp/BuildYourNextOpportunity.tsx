import { Briefcase, LucideIcon, Pencil, Users } from "lucide-react";
import React from "react";

interface Items {
  name: string;
  icon: LucideIcon;
}
const BuildYourNextOpportunity = () => {
  const items: Items[] = [
    { name: "Professional network", icon: Users },
    { name: "Share your journey", icon: Pencil },
    { name: "Discover opportunities", icon: Briefcase },
  ];
  return (
    <div className="flex flex-col gap-2 lg:gap-4">
      <h2 className="font-bold">
        Build your <br />
        <p className="">
          next <span className="text-fourth-color">opportunity.</span>{" "}
        </p>
      </h2>
      <p className="text-sm sm:text-md lg:text-lg xl:text-xl  font-medium">
        Connect with professionals,share your work, and find opportunities that
        move your career forward.
      </p>
      <div className="hidden lg:flex flex-col gap-3 ">
        {items.map((item) => {
          const Icon = item?.icon;

          return (
            <div
              className="flex flex-row gap-3 lg:gap-4 items-center"
              key={item?.name}
            >
              <div className="bg-primary-color p-3 rounded-2xl">
                <Icon className="text-md text-fourth-color" />
              </div>
              <span className="font-semibold text-md lg:text-lg xl:text-lg">
                {item?.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BuildYourNextOpportunity;
