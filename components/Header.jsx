"use client"
import React, { useState } from "react";

const Header = () => {
  const [dark, setDark] = useState(() => {
    try {
      const stored =
        typeof window !== "undefined" && localStorage.getItem("ea_theme");
      if (stored) return stored === "dark";
      return (
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      );
    } catch (e) {
      return false;
    }
  });
  // Toggle theme and save preference
  const toggleTheme = () => {
    setDark((s) => {
      const next = !s;
      try {
        localStorage.setItem("ea_theme", next ? "dark" : "light");
      } catch (e) {}
      return next;
    });
  };

  const cx = (...parts) => parts.filter(Boolean).join(" ");

  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div
          className={cx(
            "w-10 h-10 rounded-lg shadow-xl flex items-center justify-center text-white text-lg font-bold transition-transform transform",
            dark
              ? "bg-gradient-to-br from-indigo-600 to-purple-600"
              : "bg-gradient-to-br from-green-400 to-blue-500"
          )}
        >
          EA
        </div>
        <div>
          <h1 className="text-2xl font-semibold leading-none">
            Excel Analytics Dashboard
          </h1>
          <p className="text-sm opacity-60">Lightweight data explorer</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-pressed={dark}
          className={cx(
            "flex items-center gap-2 px-3 py-2 rounded-lg border shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1",
            dark
              ? "bg-gray-800 border-gray-700 text-gray-100 hover:shadow-md"
              : "bg-white border-gray-200 text-gray-800 hover:shadow"
          )}
        >
          <span
            className="w-5 h-5 flex items-center justify-center"
            aria-hidden
          >
            {dark ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path d="M21.752 15.002A9 9 0 119.001 2.25 7 7 0 0021.752 15z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path d="M12 3a1 1 0 011 1v1a1 1 0 11-2 0V4a1 1 0 011-1zm5.657 2.343a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM21 11a1 1 0 110 2h-1a1 1 0 110-2h1zM6.05 5.636a1 1 0 00-1.414 0l-.707.707A1 1 0 105.343 7.757l.707-.707a1 1 0 000-1.414zM12 19a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm-7-8a1 1 0 110 2H4a1 1 0 110-2h1zm1.757 7.657a1 1 0 001.414 0l.707-.707a1 1 0 10-1.414-1.414l-.707.707a1 1 0 000 1.414zM18.364 18.364a1 1 0 001.414-1.414l-.707-.707a1 1 0 10-1.414 1.414l.707.707zM12 7a5 5 0 100 10 5 5 0 000-10z" />
              </svg>
            )}
          </span>

          <span className="text-sm font-medium">
            {dark ? "Dark" : "Light"} Mode
          </span>
        </button>

        {/* Share / Reset */}
        <button
          className={cx(
            "px-4 py-2 rounded-lg border shadow-sm transition duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1",
            dark ? "bg-gray-800 border-gray-700" : "bg-white/80 border-gray-200"
          )}
        >
          Share
        </button>

        <button className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition">
          Reset
        </button>
      </div>
    </header>
  );
};

export default Header;
