import { useState } from "react";
import { FileText, Save } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function NoteForm({
  initial,
  submitLabel,
  busy = false,
  onSubmit,
  onCancel,
}) {
  const [title, setTitle] = useState(initial?.title || "");
  const [content, setContent] = useState(initial?.content || "");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("Please enter both a title and note content.");
      return;
    }

    const saved = await onSubmit({ title, content });
    if (saved && !initial) {
      setTitle("");
      setContent("");
    }
  }

  const field = "w-full rounded-xl border border-white/10 bg-[#111a2d] px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/15";
  const label = "mb-2 block text-xs font-semibold uppercase tracking-[.13em] text-slate-400";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={label} htmlFor="note-title">Note title</label>
        <Input
          id="note-title"
          className={field}
          maxLength={120}
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Data Structures — Linked List"
        />
      </div>

      <div>
        <label className={label} htmlFor="note-content">Note content</label>
        <Textarea
          id="note-content"
          className={`${field} min-h-36 resize-y`}
          rows={6}
          maxLength={12000}
          required
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write your personal note here..."
        />
        <p className="mt-2 text-right text-xs text-slate-500">{content.length}/12000</p>
      </div>

      <div className="rounded-xl border border-violet-400/20 bg-violet-400/5 p-4 text-sm text-slate-300">
        <div className="flex items-center gap-2 font-semibold text-violet-200">
          <FileText size={16} /> Private personal note
        </div>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Your note is saved to your account and is visible only to you.
        </p>
      </div>

      {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <button
          disabled={busy}
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-400 disabled:opacity-50"
        >
          <Save size={16} />
          {busy ? "Saving…" : submitLabel || (initial ? "Update note" : "Add note")}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 hover:bg-white/5"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
