import CityWaves from "@/components/layouts/CityWaves";
import SignUpWaves from "@/components/layouts/SignUpWaves.";
import BuildYourNextOpportunity from "@/components/signUp/BuildYourNextOpportunity";

import ToggleMode from "@/components/ToggleMode";
import Image from "next/image";
import React from "react";
import SignUpForm from "../features/auth/SignUpForm";

const SignUpPage = () => {
  return (
    <div className="relative h-dvh sm:h-screen w-full">
      <SignUpWaves className="absolute top-0 left-0 -z-50" />
      <div className="w-full lg:max-w-7xl mx-auto p-4 h-screen  lg:flex lg:flex-row   lg:justify-center ">
        <div className="flex flex-col lg:flex-col gap-2 lg:gap-8">
          {/* first part */}
          <div className="flex flex-row justify-between ">
            {/* logo */}
            <div className="w-full h-auto">
              <Image
                src="/logo.png"
                width={240}
                height={60}
                alt="logo"
                className="w-40 sm:w-50 h-auto"
              />
            </div>
            {/* logo */}
            {/* <ToggleMode /> */}
          </div>
          {/* first part */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:h-[calc(100vh-200px)]  lg:h-[calc(100vh-400px)]  sm:justify-center sm:items-center ">
            {/* second part */}
            <BuildYourNextOpportunity />
            {/* second part */}

            {/* third part */}
            <SignUpForm />

            {/* third part */}
          </div>
        </div>
      </div>
      <CityWaves className="absolute bottom-0 -z-50" />
    </div>
  );
};

export default SignUpPage;
