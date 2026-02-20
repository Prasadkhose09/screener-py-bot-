import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-transparent font-sans text-slate-200 selection:bg-blue-500 selection:text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64 relative">
        <Header />
        <main className="flex-1 p-8 mt-20 overflow-y-auto custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-6 animate-fade-in-up">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
