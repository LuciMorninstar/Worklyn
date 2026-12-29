"use client";
import {
  ArrowRight,
  Briefcase,
  Building,
  Lock,
  Mail,
  UserIcon,
} from "lucide-react";
import React, { useState } from "react";

const SignUpForm = () => {
  const [role, setRole] = useState("USER");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full bg-surface-background shadow-lg p-5 xl:p-10 flex flex-col gap-2 rounded-3xl">
      <div className="flex flex-col gap-1 items-center">
        <h3 className="font-bold ">Create your Worklyn account</h3>
        <h6 className="font-semibold">
          Start building your professional presence.
        </h6>
      </div>

      {/* two buttons */}
      <div className="flex flex-row gap-2">
        <button
          type="button"
          onClick={() => setRole("USER")}
          className={`flex-1 px-4 py-2 rounded-3xl flex flex-row gap-2 items-center justify-center cursor-pointer transition-all duration-200 ease-in ${
            role === "USER" ? "bg-primary-color" : "bg-tertiary-color"
          }`}
        >
          <Briefcase className="h-5 md:h-6 lg:h-8" />
          <span className="  text-sm sm:text-md lg:text-lg">Job Seeker</span>
        </button>

        <button
          type="button"
          onClick={() => setRole("RECRUITER")}
          className={`flex-1 px-4 py-2  rounded-3xl flex flex-row gap-2 items-center justify-center cursor-pointer transition-all duration-200 ease-in ${
            role === "RECRUITER" ? "bg-primary-color" : "bg-tertiary-color"
          }`}
        >
          <Building className="h-5 md:h-6 lg:h-8" />
          <span className=" text-sm lg:text-md lg:text-lg">Recruiter</span>
        </button>
      </div>
      {/* two button */}

      <form className="flex flex-col gap-2">
        <input type="hidden" value={role} name="role" />
        <div className="relative w-full h-fit border rounded-3xl border-gray-300 flex flex-row items-center gap-4">
          <UserIcon className="absolute left-2 h-5 md:h-6 lg:h-8" />
          <input
            onChange={handleChange}
            className="w-full h-full pl-10 py-2 lg:py-3 outline-none text-md placeholder:text-sm lg:placeholder:text-md"
            type="text"
            placeholder="Your Name"
            value={formData.name}
            name="name"
          />
        </div>
        <div className="form">
          <Mail className="absolute left-2 h-5 md:h-6 lg:h-8" />
          <input
            name="email"
            onChange={handleChange}
            className="w-full h-full pl-10 py-2 lg:py-3 outline-none text-md placeholder:text-sm lg:placeholder:text-md"
            type="email"
            placeholder="Email Address"
            value={formData.email}
          />
        </div>
        <div className="form">
          <Lock className="absolute left-2 h-5 md:h-6 lg:h-8" />
          <input
            name="password"
            onChange={handleChange}
            className="w-full h-full pl-10 py-2 lg:py-3 outline-none text-md placeholder:text-sm lg:placeholder:text-md"
            type="password"
            placeholder="Password"
            value={formData.password}
          />
        </div>
        <div className="form">
          <Lock className="absolute left-2 h-5 md:h-6 lg:h-8" />
          <input
            name="confirmPassword"
            onChange={handleChange}
            className="w-full h-full pl-10 py-2 lg:py-3 outline-none text-md placeholder:text-sm lg:placeholder:text-md"
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
          />
        </div>

        <button className="w-full px-4 py-2 rounded-3xl bg-primary-color flex flex-row gap-2 items-center justify-center cursor-pointer">
          <span className="text-sm lg:text-md xl:text-lg font-semibold">
            Create account{" "}
          </span>
          <ArrowRight />
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;
