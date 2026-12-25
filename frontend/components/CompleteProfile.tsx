"use client";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CompleteProfile = () => {
  return (
    <div className="bg-tertiary-color p-4 flex flex-col gap-2 rounded-3xl">
      <Image
        src="/logo2.png"
        width={240}
        height={60}
        alt="image"
        className="w-16 h-12"
      />
      <h3 className="font-bold">
        Grow your <br />
        career faster
      </h3>
      <p className="text-md font-md">
        Complete your profile to unlock more opportunities.
      </p>
      <Link
        href="/profile"
        className="w-full flex flex-row gap-2 bg-fourth-color text-gray-200 rounded-3xl px-3 py-3 text-md"
      >
        <div className="flex flex-row gap-2 items-center justify-center">
          <span className="text-md">Complete Profile</span>
          <ArrowRight className="text-gray-200" />
        </div>
      </Link>
    </div>
  );
};

export default CompleteProfile;
