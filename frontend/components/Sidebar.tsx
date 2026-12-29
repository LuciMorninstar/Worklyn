import Image from "next/image";
import { navItems } from "@/constants/Sidebar";
import CompleteProfile from "./CompleteProfile";
import ToggleMode from "./ToggleMode";

const Sidebar = () => {
  const NAVITEMS = navItems.filter((item) => item.desktop !== false);
  return (
    <div className="w-full px-3 flex flex-col gap-4">
      {/* logo */}
      <div className="w-full h-auto">
        <Image
          src="/logo.png"
          width={240}
          height={60}
          alt="logo"
          className="w-full h-auto"
        />
      </div>
      {/* logo */}

      {/* sidebarItems */}
      <div className="flex flex-col gap-0  px-4">
        {NAVITEMS.map((nav, i) => {
          const Icon = nav?.icon;
          return (
            <div key={nav?.label} className="group sidebarItems ">
              <Icon size={20} className="group_hover_style" />
              <span className="group_hover_style">{nav?.label}</span>
            </div>
          );
        })}
      </div>
      {/* sidebarItems */}
      <CompleteProfile />
      <div className=" w-full text-right pr-6">
        <ToggleMode />
      </div>
    </div>
  );
};

export default Sidebar;
