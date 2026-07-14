import React from "react";
import Link from "next/link";

const Logo = () => {
  return (
    <div>
      <Link
        href="/"
        className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
      >
        GadgetLoop
      </Link>
    </div>
  );
};

export default Logo;
