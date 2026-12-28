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
    <div className="w-full bg-primary-color p-4 flex flex-col gap-2 rounded-3xl">
      <div>
        <h2 className="font-bold ">Create your Worklyn account</h2>
        <h4>Start building your professional presence.</h4>
      </div>

      {/* two buttons */}
      <div className="flex flex-row gap-2">
        <button
          type="button"
          onClick={() => setRole("USER")}
          className={`flex-1 px-4 py-2 rounded-3xl flex flex-row gap-2 items-center transition-all duration-200 ease-in ${
            role === "USER" ? "bg-fourth-color" : "bg-secondary-color"
          }`}
        >
          <Briefcase />
          <span>Job Seeker</span>
        </button>

        <button
          type="button"
          onClick={() => setRole("RECRUITER")}
          className={`flex-1 px-4 py-2  rounded-3xl flex flex-row gap-2 items-center transition-all duration-200 ease-in ${
            role === "RECRUITER" ? "bg-fourth-color" : "bg-secondary-color"
          }`}
        >
          <Building />
          <span>Recruiter</span>
        </button>
      </div>
      {/* two button */}

      <form className="flex flex-col gap-2">
        <input type="hidden" value={role} name="role" />
        <div className="relative w-full h-fit border rounded-3xl border-gray-300 flex flex-row items-center gap-4">
          <UserIcon className="absolute left-2     " />
          <input
            onChange={handleChange}
            className="w-full h-full pl-10 py-3 outline-none text-md placeholder:text-md"
            type="text"
            placeholder="Full name"
            value={formData.name}
            name="name"
          />
        </div>
        <div className="relative w-full h-fit border rounded-3xl border-gray-300 flex flex-row items-center gap-4">
          <Mail className="absolute left-2     " />
          <input
            name="email"
            onChange={handleChange}
            className="w-full h-full pl-10 py-3 outline-none text-md placeholder:text-md"
            type="email"
            placeholder="Email Address"
            value={formData.email}
          />
        </div>
        <div className="relative w-full h-fit border rounded-3xl border-gray-300 flex flex-row items-center gap-4">
          <Lock className="absolute left-2     " />
          <input
            name="password"
            onChange={handleChange}
            className="w-full h-full pl-10 py-3 outline-none text-md placeholder:text-md"
            type="password"
            placeholder="Password"
            value={formData.password}
          />
        </div>
        <div className="relative w-full h-fit border rounded-3xl border-gray-300 flex flex-row items-center gap-4">
          <Lock className="absolute left-2     " />
          <input
            name="confirmPassword"
            onChange={handleChange}
            className="w-full h-full pl-10 py-3 outline-none text-md placeholder:text-md"
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
          />
        </div>

        <button className="w-full px-4 py-2 rounded-3xl bg-fourth-color flex flex-row gap-2 items-center justify-center">
          <span>Create account </span>
          <ArrowRight />
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;
