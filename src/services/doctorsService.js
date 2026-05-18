import { db } from '../lib/firebase'
import {
  collection, doc, getDocs, getDoc,
  addDoc, updateDoc, deleteDoc,
  query, orderBy, serverTimestamp
} from 'firebase/firestore'

const COL = 'doctors'

export const doctorsService = {
  async getAll() {
    const q = query(collection(db, COL), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  },

  async getById(id) {
    const snap = await getDoc(doc(db, COL, id))
    return snap.exists() ? { id: snap.id, ...snap.data() } : null
  },

  async add(data) {
    return await addDoc(collection(db, COL), {
      ...data,
      available: true,
      rating: 5.0,
      reviewsCount: 0,
      createdAt: serverTimestamp()
    })
  },

  async update(id, data) {
    await updateDoc(doc(db, COL, id), {
      ...data,
      updatedAt: serverTimestamp()
    })
  },

  async delete(id) {
    await deleteDoc(doc(db, COL, id))
  }
}