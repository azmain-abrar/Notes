import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1220] text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-9 md:px-8 md:py-12">
        <Outlet />
      </main>
      <footer className="border-t border-white/[.07] px-4 py-6 text-center text-xs text-slate-600">
        Campus Workspace · Your private notes space
      </footer>
    </div>
  );
}
