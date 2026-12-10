import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyNotes } from "../services/notes";
import SummaryCard from "../components/SummaryCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, FileText, PlusCircle, ShieldCheck, Sparkles } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getMyNotes(user.uid)
      .then((data) => !cancelled && setNotes(data))
      .catch((loadError) => !cancelled && setError(loadError.message || "Could not load your notes. Please try again."))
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
            <Button asChild className="h-auto rounded-xl bg-violet-500 px-5 py-3 font-semibold text-white shadow-none hover:bg-violet-400">
              <Link to="/notes"><PlusCircle size={16} /> Open My Notes</Link>
            </Button>
            <a href="#recent-notes" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Recent notes <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <SummaryCard label="My notes" value={loading || error ? "—" : notes.length} hint="Personal notes saved" icon={FileText} />
        <SummaryCard label="Workspace" value="Private" hint="Only you can access your notes" icon={BookOpen} />
        <SummaryCard label="Account" value="Verified" hint="Institutional email confirmed" icon={ShieldCheck} />
      </section>

      <section id="recent-notes" className="rounded-2xl border border-white/10 bg-[#172238] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-xs font-bold uppercase tracking-[.18em] text-violet-300">Your collection</p><h2 className="mt-1 text-xl font-semibold text-white">Recent notes</h2></div>
          <Link to="/notes" className="text-sm font-semibold text-violet-300 hover:text-violet-200">Manage notes <ArrowRight className="ml-1 inline" size={15} /></Link>
        </div>
        {error && <p role="alert" className="mt-5 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}
        {loading ? <p className="mt-5 text-sm text-slate-400">Loading notes…</p> : error ? null : notes.length === 0 ? (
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