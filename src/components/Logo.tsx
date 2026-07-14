import React from "react";
import Link from "next/link";
import { PiCpuBold } from "react-icons/pi";

const Logo = () => {
  return (
    <div>
      <Link
        href="/"
        className="text-3xl font-bold bg-linear-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent inline-flex items-center gap-3"
      >
        <div className="w-8 h-8 bg-linear-to-r from-blue-500 via-indigo-600 to-purple-700 rounded-lg flex items-center justify-center font-bold text-lg shadow-[0_0_15px_rgba(59,130,246,0.5)]">
          <PiCpuBold size="20px" color="white" />
        </div>
        GadgetLoop
      </Link>
    </div>
  );
};

export default Logo;
