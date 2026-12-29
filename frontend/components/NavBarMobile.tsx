import { topNavItems } from "@/constants/NavBar";
import Image from "next/image";
import React from "react";
import profile from "../public/profile.png";
import Link from "next/link";

const NavBarMobile = () => {
  const mobileNavItems = topNavItems.filter((i) => i.mobile === true);

  return (
    <div className="lg:hidden w-full bg-red-500 py-2 px-2 flex flex-row justify-between items-center">
      {/* logo */}
      <div className="w-40 h-auto ">
        <Image
          src="/logo.png"
          width={240}
          height={60}
          alt="logo"
          className="w-40 h-auto"
        />
      </div>
      {/* logo */}

      <div className="flex flex-row gap-4">
        {mobileNavItems.map((nav) => {
          const Icon = nav?.icon;

          return (
            <div className="flex flex-row items-center gap-2" key={nav?.name}>
              <Link href={nav?.path}>{Icon && <Icon size={20} />}</Link>
              {nav?.name === "Profile" && (
                <Link
                  href={nav?.path}
                  className="size-10 rounded-full overflow-hidden bg-green-500"
                >
                  <Image
                    src={profile}
                    width={400}
                    height={400}
                    alt="profilePic"
                    className="w-full h-full  object-cover object-center"
                  />
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NavBarMobile;
