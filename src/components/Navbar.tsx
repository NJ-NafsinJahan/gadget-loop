"use client";

import React, { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const loggedOutRoutes = [
    { name: "Home", path: "/" },
    { name: "Gadgets", path: "/gadgets" },
    { name: "About Us", path: "/about" },
  ];

  const loggedInRoutes = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "My Cart", path: "/cart" },
    { name: "Orders", path: "/orders" },
    { name: "Profile", path: "/profile" },
  ];

  // route select according to current state
  const currentRoutes = isLoggedIn ? loggedInRoutes : loggedOutRoutes;

  return (
    <div className="fixed top-0.5 left-0.5 right-0.5 w-full z-30">
      <nav className="bg-white/70 dark:bg-black/70 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg rounded-2xl px-6 py-3 transition-all duration-300">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation Routes */}
          <div className="hidden md:flex items-center gap-6">
            {currentRoutes.map((route) => (
              <Link
                key={route.path}
                href={route.path}
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {route.name}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <button
                onClick={() => setIsLoggedIn(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-xl transition-all shadow-md shadow-red-500/20"
              >
                Sign Out
              </button>
            ) : (
              <>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsLoggedIn(true)}
                  className="px-4 py-2 text-sm md:text-base font-medium text-white bg-blue-600 hover:bg-blue-500 active:scale-95 rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Hamburger Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 dark:text-gray-200 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Responsive Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col gap-3 animate-fadeIn">
            {currentRoutes.map((route) => (
              <Link
                key={route.path}
                href={route.path}
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600"
              >
                {route.name}
              </Link>
            ))}

            <hr className="border-gray-200 dark:border-gray-700 my-1" />

            {/* Auth Buttons (Mobile) */}
            {isLoggedIn ? (
              <button
                onClick={() => {
                  setIsLoggedIn(false);
                  setIsMenuOpen(false);
                }}
                className="w-full text-center px-4 py-2.5 text-sm font-medium text-white bg-red-500 rounded-xl"
              >
                Sign Out
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsLoggedIn(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-center px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 rounded-xl"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setIsLoggedIn(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-center px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-xl"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        )}
      </nav>
    </div>
  );
}
