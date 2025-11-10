import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-200 to-blue-200">
      <div className="bg-white/70 rounded-2xl shadow-lg flex flex-col items-center px-8 py-10 w-full max-w-sm">
        <div className="flex flex-col justify-center items-center gap-4 mb-3">
          <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-slate-700 text-white text-xl font-bold">
            SD
          </div>
        </div>
        <h2 className="text-xl font-semibold text-slate-800 mb-1">
          SudaLink Dukkan
        </h2>
        <p className="text-sm text-gray-500 mb-4">Admin Dashboard</p>
        <form className="w-full space-y-4" onSubmit={handleSubmit}>
          <div className="text-sm text-slate-700 font-medium">
            Email / Username
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75a.75.75 0 0 1 .75-.75h18a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-18a.75.75 0 0 1-.75-.75V6.75zm3.19 0 6.07 4.654a2.25 2.25 0 0 0 2.74 0L20.56 6.75"
                />
              </svg>
            </span>
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="pl-10 pr-3 h-10 w-full rounded-md border border-gray-300 focus:border-blue-400 bg-white/80 text-sm outline-none"
            />
          </div>
          <div className="text-sm text-slate-700 font-medium">Password</div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5v-2.625A4.125 4.125 0 0 0 12.375 3.75a4.125 4.125 0 0 0-4.125 4.125V10.5m13.125 0a2.625 2.625 0 0 1-2.625 2.625h-13.5A2.625 2.625 0 0 1 2.25 10.5m16.5 0V9.75A6.375 6.375 0 0 0 12 3.75a6.375 6.375 0 0 0-6.375 6v.75"
                />
              </svg>
            </span>
            <input
              type="password"
              required
              placeholder="Enter your password"
              className="pl-10 pr-3 h-10 w-full rounded-md border border-gray-300 focus:border-blue-400 bg-white/80 text-sm outline-none"
            />
          </div>
          <div className="w-full flex justify-end">
            <button
              type="button"
              className="text-blue-500 text-sm mt-1 mb-3 hover:underline transition"
            >
              Forgot Password?
            </button>
          </div>
          <button
            type="submit"
            className="w-full h-10 bg-slate-700 hover:bg-slate-800 text-white rounded-md font-semibold transition mb-2 text-sm"
          >
            Login
          </button>
        </form>
        <div className="text-gray-500 text-xs mt-3 mb-1 text-center">
          Access restricted to authorized administrators
        </div>
      </div>
      <div className="fixed bottom-6 left-0 w-full text-center text-xs text-gray-500">
        © 2024 SudaLink Dukkan. All rights reserved.
      </div>
    </div>
  );
}

export default Login;
