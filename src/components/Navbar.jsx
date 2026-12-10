import { NavLink, useNavigate } from "react-router-dom";
import { BookOpen, LayoutDashboard, LogOut, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../firebase/auth";
import { isInstitutionalEmail } from "../utils/email";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const signedIn = Boolean(user && user.emailVerified && isInstitutionalEmail(user.email));

  async function handleSignOut() {
    await logoutUser();
    navigate("/login", { replace: true });
  }

  const navClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-violet-500/15 text-violet-200" : "text-slate-400 hover:bg-white/5 hover:text-white"}`;

  return (
    <header className="sticky top-0 z-30 border-b border-white/[.08] bg-[#0b1220]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8" aria-label="Main navigation">
        <NavLink to={signedIn ? "/dashboard" : "/"} className="flex items-center gap-3">
          <span className="rounded-xl bg-violet-500 p-2 text-white shadow-lg shadow-violet-950/40"><BookOpen size={19} /></span>
          <span><span className="block text-base font-bold tracking-tight text-white">Campus <span className="text-violet-300">Workspace</span></span></span>
        </NavLink>

        {signedIn ? (
          <>
            <div className="order-3 flex w-full items-center gap-1 overflow-x-auto md:order-2 md:w-auto">
              <NavLink to="/dashboard" className={navClass}><LayoutDashboard size={16} />Dashboard</NavLink>
              <NavLink to="/notes" className={navClass}><StickyNote size={16} />My Notes</NavLink>
            </div>
            <div className="order-2 flex items-center gap-3 md:order-3">
              <span className="max-w-32 truncate text-xs text-slate-500 sm:max-w-48">{user.email}</span>
              <Button variant="outline" size="sm" onClick={handleSignOut} className="h-auto rounded-xl border-white/10 bg-transparent px-3 py-2 text-xs font-semibold text-slate-300 shadow-none hover:bg-white/5 hover:text-white"><LogOut size={14} />Sign out</Button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <NavLink to="/login" className={({ isActive }) => `rounded-xl px-4 py-2 text-sm ${isActive ? "bg-violet-500/15 font-semibold text-violet-200" : "text-slate-300 hover:text-white"}`}>Sign in</NavLink>
            <NavLink to="/register" className={({ isActive }) => `rounded-xl px-4 py-2 text-sm font-semibold text-white ${isActive ? "bg-violet-400 ring-2 ring-violet-300/50" : "bg-violet-500 hover:bg-violet-400"}`}>Register</NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}