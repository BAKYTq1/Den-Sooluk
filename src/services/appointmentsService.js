import { db } from '../lib/firebase'
import {
  collection, doc, getDocs, addDoc, updateDoc,
  query, orderBy, where, serverTimestamp
} from 'firebase/firestore'

const COL = 'appointments'

export const appointmentsService = {
  async getAll() {
    const q = query(collection(db, COL), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  },

  async getByDoctor(doctorId) {
    const q = query(
      collection(db, COL),
      where('doctorId', '==', doctorId),
      orderBy('date')
    )
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  },

  async add(data) {
    return await addDoc(collection(db, COL), {
      ...data,
      status: 'pending',
      createdAt: serverTimestamp()
    })
  },

  // status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  async updateStatus(id, status) {
    await updateDoc(doc(db, COL, id), { status })
  }
}