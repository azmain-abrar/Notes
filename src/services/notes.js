import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/firebase.config";

// The assignment requires exactly one collection: notes.
const notesCollection = collection(db, "notes");

export function addNote(uid, data) {
  return addDoc(notesCollection, {
    title: data.title.trim(),
    content: data.content.trim(),
    userId: uid,
    createdAt: serverTimestamp(),
  });
}

export async function getMyNotes(uid) {
  const notesQuery = query(
    notesCollection,
    where("userId", "==", uid)
  );
  const snapshot = await getDocs(notesQuery);

  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort(
      (a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0)
    );
}

export function updateNote(id, data) {
  return updateDoc(doc(db, "notes", id), {
    title: data.title.trim(),
    content: data.content.trim(),
  });
}

export function removeNote(id) {
  return deleteDoc(doc(db, "notes", id));
}
