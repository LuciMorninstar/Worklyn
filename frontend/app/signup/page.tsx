import CityWaves from "@/components/layouts/CityWaves";
import BuildYourNextOpportunity from "@/components/signUp/BuildYourNextOpportunity";
import SignUpForm from "@/components/signUp/SignUpForm";
import Image from "next/image";
import React from "react";

const SignUpPage = () => {
  return (
    <div className="h-screen w-full">
      <div className="w-full lg:max-w-7xl mx-auto p-4 h-screen ">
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
                className="w-40 h-auto"
              />
            </div>
            {/* logo */}
            <div>Theme Toggle</div>
          </div>
          {/* first part */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* second part */}
            <BuildYourNextOpportunity />
            {/* second part */}

            {/* third part */}
            <SignUpForm />

            {/* third part */}
          </div>
        </div>
      </div>
      <CityWaves />
    </div>
  );
};

export default SignUpPage;
