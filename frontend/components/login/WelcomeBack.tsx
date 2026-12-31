import {
  Briefcase,
  ChartNoAxesCombined,
  LucideIcon,
  Users,
} from "lucide-react";

interface Items {
  name: string;
  icon: LucideIcon;
}
const WelcomeBack = () => {
  const items: Items[] = [
    { name: "Build Your Professional Network", icon: Users },
    { name: "Discover opportunities", icon: Briefcase },
    { name: "Grow your career", icon: ChartNoAxesCombined },
  ];
  return (
    <div className="flex flex-col gap-2 lg:gap-4">
      <h2 className="font-bold">
        Welcome <span className="text-fourth-color">Back!.</span>
      </h2>
      <p className="text-sm sm:text-md lg:text-lg xl:text-xl  font-medium">
        SignIn to connect, collaborate and grow with Worklyn.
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

export default WelcomeBack;
