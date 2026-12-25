import { navItems } from "@/constants/Sidebar";
import React from "react";

const BottomNav = () => {
  const NAVITEMS = navItems.filter((item) => item.mobile !== false);
  return (
    <nav className="w-full bg-primary-color/80 flex flex-row rounded-4xl py-2 px-2">
      {NAVITEMS.map((nav, i) => {
        const Icon = nav?.icon;
        return (
          <div
            key={nav?.label}
            className="group flex flex-1 min-w-0 flex-col items-center justify-center py-2 rounded-3xl gap-0 text-center rounded-3xl hover:bg-secondary-color cursor-pointer transition-all duration-200 active:bg-secondary-color "
          >
            <Icon size={20} className="navContent " />
            <h5 className="navContent">{nav?.label}</h5>
          </div>
        );
      })}
    </nav>
  );
};

export default BottomNav;
