import { db } from '../lib/firebase'
import {
  collection, doc, getDocs, addDoc, updateDoc, deleteDoc,
  query, orderBy, where, serverTimestamp
} from 'firebase/firestore'

const COL = 'reviews'

export const reviewsService = {
  async getApproved() {
  const q = query(
    collection(db, COL),
    where('approved', '==', true),
    orderBy('createdAt', 'desc')
  )
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
},

  async getAll() {
    const q = query(collection(db, COL), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  },

  async add(data) {
    return await addDoc(collection(db, COL), {
      ...data,
      approved: false,
      createdAt: serverTimestamp()
    })
  },

  async approve(id) {
    await updateDoc(doc(db, COL, id), { approved: true })
  },

  async delete(id) {
    await deleteDoc(doc(db, COL, id))
  }
}
