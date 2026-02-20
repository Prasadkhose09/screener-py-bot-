import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path
      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
      : "text-slate-400 hover:bg-slate-800/50 hover:text-white hover:translate-x-1";
  };

  return (
    <aside className="bg-slate-900/90 backdrop-blur-xl w-64 h-screen fixed top-0 left-0 flex flex-col border-r border-slate-700/50 z-50 transition-all duration-300 shadow-2xl">
      <div className="h-20 flex items-center px-6 border-b border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
            F
          </div>
          <span className="text-white text-xl font-bold tracking-tight">
            Findoc<span className="text-blue-500">.</span>
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Main Menu
        </div>

        <Link
          to="/"
          className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive("/")}`}
        >
          <LayoutDashboard className="w-5 h-5 mr-3 transition-transform group-hover:scale-110" />
          <span className="font-medium tracking-wide">Screener</span>
          {location.pathname === "/" && (
            <ChevronRight className="w-4 h-4 ml-auto text-blue-300" />
          )}
        </Link>

        <Link
          to="/tfinance"
          className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive("/tfinance")}`}
        >
          <TrendingUp className="w-5 h-5 mr-3 transition-transform group-hover:scale-110" />
          <span className="font-medium tracking-wide">YFinance</span>
          {location.pathname === "/tfinance" && (
            <ChevronRight className="w-4 h-4 ml-auto text-blue-300" />
          )}
        </Link>
      </nav>

      <div className="p-4 border-t border-slate-800 bg-slate-950/30">
        <div className="flex items-center p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold shadow-sm">
            JD
          </div>
          <div className="ml-3 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">John Doe</p>
            <p className="text-xs text-slate-400 truncate">Pro Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
