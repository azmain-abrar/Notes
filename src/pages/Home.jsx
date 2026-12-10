import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cloud, GraduationCap, ShieldCheck, Sparkles, StickyNote } from "lucide-react";

const features = [
  { icon: StickyNote, title: "Personal notes", text: "Create, edit and organize your own study notes in one private workspace." },
  { icon: Cloud, title: "Cloud storage", text: "Your notes stay saved in Firestore and are available when you sign in again." },
  { icon: GraduationCap, title: "Built for students", text: "A focused campus workspace with institutional email verification." },
];

export default function Home() {
  return (
    <div className="space-y-20 py-6 md:py-12">
      <section className="relative overflow-hidden rounded-[2rem] border border-violet-300/15 bg-gradient-to-br from-[#24204c] via-[#192642] to-[#111c30] px-7 py-16 text-center md:px-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-violet-200/20 bg-violet-200/10 px-4 py-2 text-xs font-semibold text-violet-200"><Sparkles size={14} /> YOUR CAMPUS WORKSPACE</div>
          <h1 className="mt-7 text-4xl font-bold tracking-tight text-white md:text-6xl">Your ideas,<br />organized in <span className="text-violet-300">one place.</span></h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300">A private online workspace for students to create, manage and revisit personal study notes from anywhere.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-auto rounded-xl bg-violet-500 px-6 py-3.5 font-semibold text-white shadow-xl shadow-violet-950/40 hover:bg-violet-400">
              <Link to="/register">Create account <ArrowRight size={16} /></Link>
            </Button>
            <Button asChild variant="outline" className="h-auto rounded-xl border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white shadow-none hover:bg-white/10 hover:text-white">
              <Link to="/login">Sign in</Link>
            </Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-500"><ShieldCheck size={14} /> Verified institutional email access</div>
        </div>
      </section>

      <section>
        <div className="mb-8 text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-violet-300">Why Campus Workspace</p><h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">A simpler way to manage your notes</h2></div>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-white/10 bg-[#172238] p-6"><div className="mb-5 inline-flex rounded-xl bg-violet-500/15 p-3 text-violet-300"><Icon size={21} /></div><h3 className="font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{text}</p></article>)}
        </div>
      </section>

      <section className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-[#172238] p-7 text-center md:flex-row md:px-9 md:text-left">
        <div><h2 className="text-xl font-bold text-white">Ready to organize your study notes?</h2><p className="mt-1 text-sm text-slate-400">Create your private workspace and keep your learning in one place.</p></div>
        <Link to="/register" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-400">Get started <ArrowRight size={16} /></Link>
      </section>
    </div>
  );
}
