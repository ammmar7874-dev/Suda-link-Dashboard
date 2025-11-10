import React, { useState, useEffect, useCallback } from "react";
import Header from "../components/Header";

const DESKTOP_WIDTH = 1024; // px

const DashboardLayout = ({ sidebar, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(
    window.innerWidth >= DESKTOP_WIDTH
  );
  const [isDesktop, setIsDesktop] = useState(
    window.innerWidth >= DESKTOP_WIDTH
  );

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= DESKTOP_WIDTH;
      setIsDesktop(desktop);
      // On mobile/tablet, close sidebar when resizing
      if (!desktop) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSidebarToggle = useCallback(() => {
    setSidebarOpen((open) => !open);
  }, []);

  return (
    <div className="min-h-screen flex relative">
      {/* Desktop Sidebar */}
      {isDesktop && (
        <aside
          className={`
            h-screen transition-all duration-200 bg-gray-800 text-white flex flex-col fixed left-0 top-0 z-30
            ${sidebarOpen ? "w-64" : "w-0 overflow-hidden"}
          `}
        >
          {sidebar}
        </aside>
      )}

      {/* Mobile/Tablet Sidebar */}
      {!isDesktop && (
        <aside
          className={`
            fixed z-30 top-0 left-0 h-screen w-64 transition-transform duration-200 bg-gray-800 text-white flex flex-col
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          {sidebar}
        </aside>
      )}

      {/* Mobile Overlay */}
      {!isDesktop && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-20 z-20"
          onClick={handleSidebarToggle}
        ></div>
      )}

      <main
        className={`bg-gradient-to-br from-cyan-200 to-blue-200 min-h-screen overflow-auto flex flex-col transition-all duration-200 ${
          isDesktop ? (sidebarOpen ? "ml-64 flex-1" : "ml-0 flex-1") : "flex-1"
        }`}
      >
        <Header
          sidebarOpen={sidebarOpen}
          isDesktop={isDesktop}
          onSidebarToggle={handleSidebarToggle}
        />
        <div className="flex-1 w-full">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
