import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { addNote, getMyNotes, removeNote, updateNote } from "../services/notes";
import NoteForm from "../components/NoteForm";
import NoteItem from "../components/NoteItem";
import { BookOpen, FileText, Plus, Pencil } from "lucide-react";

export default function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);
  const refresh = () => setReloadKey((k) => k + 1);

  useEffect(() => {
    let cancelled = false;
    getMyNotes(user.uid)
      .then((data) => !cancelled && setNotes(data))
      .catch((loadError) =>
        !cancelled &&
        setError(loadError.message || "Could not load your notes. Check your Firestore rules.")
      )
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [user.uid, reloadKey]);

  async function saveNote(data) {
    setBusy(true);
    setMessage("");
    setError("");
    try {
      if (editing) {
        await updateNote(editing.id, data);
        setMessage("Your note was updated successfully.");
      } else {
        await addNote(user.uid, data);
        setMessage("Your note was added successfully.");
      }
      setEditing(null);
      refresh();
      return true;
    } catch (saveError) {
      setError(saveError.message || "Could not save your note.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function deleteNote(note) {
    if (!window.confirm(`Delete “${note.title}”?`)) return;
    setError("");
    setMessage("");
    try {
      await removeNote(note.id);
      setMessage("Your note was deleted.");
      refresh();
    } catch (deleteError) {
      setError(deleteError.message || "Could not delete this note.");
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-[.22em] text-violet-300">Your private workspace</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">{editing ? "Edit note" : "My Notes"}</h1>
        <p className="mt-2 text-slate-400">Create, organize and manage your personal study notes.</p>
      </header>

      <section className="rounded-2xl border border-white/10 bg-[#172238] p-5 shadow-2xl shadow-black/10 md:p-7">
        <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-5">
          <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300">
            {editing ? <Pencil size={22} /> : <Plus size={22} />}
          </div>
          <div>
            <h2 className="font-semibold text-white">{editing ? "Update your note" : "Create a new note"}</h2>
            <p className="mt-1 text-sm text-slate-400">Only your account can access these notes.</p>
          </div>
        </div>
        <NoteForm
          key={editing?.id || "new-note"}
          initial={editing || undefined}
          busy={busy}
          submitLabel={editing ? "Save changes" : "Add note"}
          onSubmit={saveNote}
          onCancel={editing ? () => setEditing(null) : undefined}
        />
      </section>

      {message && <p role="status" className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p>}
      {error && <p role="alert" className="rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-violet-300">Personal collection</p>
            <h2 className="mt-1 text-xl font-semibold text-white">Saved notes</h2>
          </div>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">{notes.length} notes</span>
        </div>

        {loading ? (
          <p className="py-8 text-slate-400">Loading your notes…</p>
        ) : notes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 py-12 text-center">
            <BookOpen className="mx-auto mb-3 text-slate-500" />
            <p className="font-medium text-slate-300">Your notes space is empty</p>
            <p className="mt-1 text-sm text-slate-500">Create your first personal note using the form above.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {notes.map((note) => (
              <div key={note.id} className="rounded-2xl border border-white/10 bg-[#172238] p-1">
                <NoteItem note={note} onEdit={setEditing} onDelete={deleteNote} />
              </div>
            ))}
          </div>
        )}
      </section>
      <p className="flex items-center gap-2 text-xs text-slate-500"><FileText size={14} /> Notes are stored in your account and are not shared with other users.</p>
    </div>
  );
}
