import React from "react";
import { useNavigate } from "react-router-dom";

const navigation = [
  {
    name: "Dashboard",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-layout-dashboard w-5 h-5 mr-2 flex-shrink-0"
        aria-hidden="true"
      >
        <rect width="7" height="9" x="3" y="3" rx="1"></rect>
        <rect width="7" height="5" x="14" y="3" rx="1"></rect>
        <rect width="7" height="9" x="14" y="12" rx="1"></rect>
        <rect width="7" height="5" x="3" y="16" rx="1"></rect>
      </svg>
    ),
    key: "dashboard",
    route: "/dashboard",
  },
  {
    name: "Products",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-package w-5 h-5 mr-2 flex-shrink-0"
        aria-hidden="true"
      >
        <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path>
        <path d="M12 22V12"></path>
        <polyline points="3.29 7 12 12 20.71 7"></polyline>
        <path d="m7.5 4.27 9 5.15"></path>
      </svg>
    ),
    key: "products",
    route: "/products",
  },
  {
    name: "Orders",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-shopping-cart w-5 h-5 mr-2 flex-shrink-0"
        aria-hidden="true"
      >
        <circle cx="8" cy="21" r="1"></circle>
        <circle cx="19" cy="21" r="1"></circle>
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
      </svg>
    ),
    key: "orders",
    route: "/orders",
  },
  {
    name: "Customers",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-users w-5 h-5 mr-2 flex-shrink-0"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
        <path d="M16 3.128a4 4 0 0 1 0 7.744"></path>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
        <circle cx="9" cy="7" r="4"></circle>
      </svg>
    ),
    key: "customers",
    route: "/customers",
  },
  {
    name: "Support",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-message-square w-5 h-5 mr-2 flex-shrink-0"
        aria-hidden="true"
      >
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path>
      </svg>
    ),
    key: "support",
    route: "/support",
  },
  {
    name: "Reports",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-file-text w-5 h-5 mr-2 flex-shrink-0"
        aria-hidden="true"
      >
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
        <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
        <path d="M10 9H8"></path>
        <path d="M16 13H8"></path>
        <path d="M16 17H8"></path>
      </svg>
    ),
    key: "reports",
  },
];

const Sidebar = ({ selected = "dashboard", onSelect }) => {
  const navigate = useNavigate();
  const handleNav = (item) => {
    if (item.route) navigate(item.route);
    if (onSelect) onSelect(item.key);
  };
  const handleLogout = () => navigate("/");
  return (
    <aside className="bg-[#1d2738] text-white h-screen overflow-y-hidden md:static flex flex-col w-64 fixed md:relative left-0 top-0 z-40 select-none">
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="w-12 h-12 bg-linear-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-lg font-bold">
          AD
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-base leading-4">Admin User</span>
          <span className="text-xs text-cyan-100">admin@sudalink.com</span>
        </div>
      </div>
      <nav className="mt-6 flex-1 overflow-visible">
        {navigation.map((item) => (
          <button
            key={item.key}
            className={`group flex items-center w-full px-6 py-2.5 text-sm font-medium rounded-l-full mb-1 transition-colors hover:bg-cyan-900/50 focus:outline-none ${
              selected === item.key ? "bg-cyan-900/80" : ""
            }`}
            onClick={() => handleNav(item)}
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        ))}
      </nav>
      {/* Logout button - below nav, above year */}
      <div className="flex flex-col items-start px-6 mb-2 mt-4">
        <button
          onClick={handleLogout}
          className="flex items-center text-sm font-medium gap-2 text-red-300 hover:text-red-400 transition rounded py-2 px-0 focus:outline-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-log-out w-5 h-5 flex-shrink-0"
            aria-hidden="true"
          >
            <path d="m16 17 5-5-5-5"></path>
            <path d="M21 12H9"></path>
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          </svg>
          <span>Logout</span>
        </button>
      </div>
      <div className="flex-0 mb-4 ml-6 text-xs text-gray-400">2024</div>
    </aside>
  );
};

export default Sidebar;
