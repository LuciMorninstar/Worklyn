"use client";
import { Briefcase, Building, UserIcon } from "lucide-react";
import React, { useState } from "react";

const SignUpForm = () => {
  const [role, setRole] = useState("USER");

  return (
    <div className="flex flex-col gap-2 rounded-3xl">
      <div>
        <h2>Create your Worklyn account</h2>
        <h4>Start building your professional presence.</h4>
      </div>

      {/* two buttons */}
      <div className="flex flex-row gap-2">
        <button
          type="button"
          onClick={() => setRole("USER")}
          className={`px-4 py-2 rounded-3xl flex flex-row gap-2 items-center transition-all duration-200 ease-in ${
            role === "USER" ? "bg-fourth-color" : "bg-secondary-color"
          }`}
        >
          <Briefcase />
          <span>Job Seeker</span>
        </button>

        <button
          type="button"
          onClick={() => setRole("RECRUITER")}
          className={`px-4 py-2  rounded-3xl flex flex-row gap-2 items-center transition-all duration-200 ease-in ${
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
        <div className="w-full bg-green-500 flex flex-row gap-4">
          <UserIcon className="absolute left-2" />
          <input
            className="w-full py-2"
            type="text"
            placeholder="Full name"
            value=""
          />
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;
