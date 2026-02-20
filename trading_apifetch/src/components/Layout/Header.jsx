import React from "react";

const Header = () => {
  return (
    <header className="glass-dark sticky top-0 z-30 flex items-center justify-between px-8 h-20 border-b border-slate-700/50 shadow-sm transition-all duration-300 ml-64 w-[calc(100%-16rem)] right-0 fixed">
      {/* Left Side - Title */}
      <div>
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 tracking-tight">
          Market Insights
        </h2>
        <p className="text-sm text-slate-400 font-medium">
          Real-time data analysis dashboard
        </p>
      </div>

      {/* Right Side - Simplified for clean look */}
      <div className="flex items-center space-x-5">
        <div className="text-sm font-medium text-slate-400 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 text-xs cursor-pointer hover:scale-105 transition-transform">
          JD
        </div>
      </div>
    </header>
  );
};

export default Header;
