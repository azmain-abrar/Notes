import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyNotes } from "../services/notes";
import { ArrowRight, BookOpen, FileText, PlusCircle, ShieldCheck, Sparkles } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getMyNotes(user.uid)
      .then((data) => !cancelled && setNotes(data))
      .catch(() => !cancelled && setNotes([]))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [user.uid]);

  const displayName = user.displayName || user.email?.split("@")[0] || "Student";

  return (
    <div className="space-y-9">
      <section className="relative overflow-hidden rounded-3xl border border-violet-300/15 bg-gradient-to-br from-[#22204a] via-[#192642] to-[#142035] p-7 md:p-10">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-xs font-medium text-violet-200"><Sparkles size={14} /> Your academic workspace</div>
          <h1 className="mt-5 text-3xl font-bold leading-tight text-white md:text-5xl">Welcome back,<br /><span className="text-violet-300">{displayName}.</span></h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300">Your personal study space is ready. Keep your important ideas and learning notes organized in one place.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/notes" className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-400"><PlusCircle size={16} /> Open My Notes</Link>
            <a href="#recent-notes" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Recent notes <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#172238] p-5"><div className="flex items-center justify-between"><span className="text-sm text-slate-400">My notes</span><FileText className="text-violet-300" /></div><p className="mt-4 text-3xl font-bold text-white">{loading ? "—" : notes.length}</p><p className="mt-1 text-xs text-slate-500">Personal notes saved</p></div>
        <div className="rounded-2xl border border-white/10 bg-[#172238] p-5"><div className="flex items-center justify-between"><span className="text-sm text-slate-400">Workspace</span><BookOpen className="text-violet-300" /></div><p className="mt-4 text-2xl font-bold text-white">Private</p><p className="mt-1 text-xs text-slate-500">Only you can access your notes</p></div>
        <div className="rounded-2xl border border-white/10 bg-[#172238] p-5"><div className="flex items-center justify-between"><span className="text-sm text-slate-400">Account</span><ShieldCheck className="text-violet-300" /></div><p className="mt-4 truncate text-lg font-bold text-white">Verified</p><p className="mt-1 text-xs text-slate-500">Institutional email confirmed</p></div>
      </section>

      <section id="recent-notes" className="rounded-2xl border border-white/10 bg-[#172238] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-xs font-bold uppercase tracking-[.18em] text-violet-300">Your collection</p><h2 className="mt-1 text-xl font-semibold text-white">Recent notes</h2></div>
          <Link to="/notes" className="text-sm font-semibold text-violet-300 hover:text-violet-200">Manage notes <ArrowRight className="ml-1 inline" size={15} /></Link>
        </div>
        {loading ? <p className="mt-5 text-sm text-slate-400">Loading notes…</p> : notes.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-white/10 p-7 text-center"><p className="text-sm text-slate-300">You have not created any notes yet.</p><Link to="/notes" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-violet-300">Create your first note <ArrowRight size={14} /></Link></div>
        ) : (
          <div className="mt-5 divide-y divide-white/10">
            {notes.slice(0, 3).map((note) => <article key={note.id} className="py-4 first:pt-0 last:pb-0"><h3 className="font-semibold text-white">{note.title}</h3><p className="mt-1 line-clamp-2 whitespace-pre-wrap text-sm text-slate-400">{note.content}</p></article>)}
          </div>
        )}
      </section>
      <p className="text-xs text-slate-500">Signed in as {user.email}</p>
    </div>
  );
}
