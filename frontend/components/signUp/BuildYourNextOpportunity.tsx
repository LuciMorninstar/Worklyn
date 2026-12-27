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
    <div className="flex flex-col gap-4">
      <h2 className="font-bold">
        Build your <br />
        <p className="text-lg sm:text-xl md:text-2xl xl:text-3xl">
          next <span className="text-fourth-color">opportunity.</span>{" "}
        </p>
      </h2>
      <p className="text-md font-md">
        Connect with professionals,share your work, and find opportunities that
        move your career forward.
      </p>
      <div className="hidden lg:block flex flex-col gap-3">
        {items.map((item) => {
          const Icon = item?.icon;

          return (
            <div className="flex flex-row gap-3 items-center" key={item?.name}>
              <div className="bg-primary-color p-3 rounded-2xl">
                <Icon className="text-md text-fourth-color" />
              </div>
              <span className="font-semibold">{item?.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BuildYourNextOpportunity;
