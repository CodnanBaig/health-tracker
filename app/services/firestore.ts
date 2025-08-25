import { doc, setDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export async function setWithPending(path: string, data: any) {
  try {
    await setDoc(doc(db, path), { ...data, pendingSync: false, createdAt: serverTimestamp() }, { merge: true });
  } catch (e) {
    await setDoc(doc(db, path), { ...data, pendingSync: true, createdAt: serverTimestamp() }, { merge: true });
    throw e;
  }
}

export async function updateWithPending(path: string, data: any) {
  try {
    await updateDoc(doc(db, path), { ...data, pendingSync: false });
  } catch (e) {
    await setDoc(doc(db, path), { ...data, pendingSync: true }, { merge: true });
    throw e;
  }
}

export async function deleteSafe(path: string) {
  try {
    await deleteDoc(doc(db, path));
  } catch (e) {
    // optionally mark as tombstone client-side
    throw e;
  }
}

