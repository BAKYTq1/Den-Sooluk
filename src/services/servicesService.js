import { db } from '../lib/firebase'
import {
  collection, doc, getDocs, addDoc, updateDoc, deleteDoc,
  query, orderBy, serverTimestamp
} from 'firebase/firestore'

const COL = 'services'

export const servicesService = {
  async getAll() {
    const q = query(collection(db, COL), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  },

  async add(data) {
    return await addDoc(collection(db, COL), {
      ...data,
      createdAt: serverTimestamp()
    })
  },

  async update(id, data) {
    await updateDoc(doc(db, COL, id), data)
  },

  async delete(id) {
    await deleteDoc(doc(db, COL, id))
  }
}