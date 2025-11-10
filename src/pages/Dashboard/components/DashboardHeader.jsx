import React from "react";

const DashboardHeader = ({ sidebarOpen, isDesktop, onSidebarToggle }) => (
  <header className="backdrop-blur-lg bg-white/40 border-b border-blue-100 flex items-center h-16 px-4 md:px-8 mb-3 sticky top-0 z-10">
    <button
      className="mr-4 focus:outline-none"
      onClick={onSidebarToggle}
      aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
    >
      {/* Desktop logic: cross if open, hamburger if closed; Mobile logic: hamburger if closed, cross if open */}
      {(isDesktop && sidebarOpen) || (!isDesktop && sidebarOpen) ? (
        // Cross Icon
        <svg
          className="w-7 h-7 text-slate-700"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      ) : (
        // Hamburger Icon
        <svg
          className="w-7 h-7 text-slate-700"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      )}
    </button>
    <span className="font-semibold text-lg text-slate-800 whitespace-nowrap">
      SudaLink Dukkan
    </span>
    <div className="flex-1"></div>
    <span className="hidden md:block text-xs text-gray-400 mr-2">2024</span>
  </header>
);

export default DashboardHeader;
