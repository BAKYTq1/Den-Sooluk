import { useReviews } from '../hooks/useReviews'
import { reviewsService } from '../services/reviewsService'
import SectionTitle from '../components/ui/SectionTitle'
import { useState } from 'react'

export default function ReviewsPage() {
  const { reviews, loading, reload } = useReviews(false)
  const [form, setForm] = useState({ patientName:'', text:'', rating:5 })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.patientName || !form.text) return
    setSending(true)
    await reviewsService.add(form)
    setSent(true)
    setSending(false)
    setForm({ patientName:'', text:'', rating:5 })
  }

  return (
    <div style={{ maxWidth:900, margin:'0 auto', padding:'40px 20px 60px' }}>
      <SectionTitle title="Отзывы пациентов" subtitle="Что говорят наши пациенты" />

      {loading ? (
        <div style={{ textAlign:'center', padding:40, color:'#6B7280' }}>Загрузка...</div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:16, marginBottom:48 }}>
          {reviews.map(r => (
            <div key={r.id} style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:16, padding:24 }}>
              <div style={{ color:'#F59E0B', fontSize:18, marginBottom:10 }}>
                {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
              </div>
              <p style={{ fontSize:14, color:'#374151', lineHeight:1.7, marginBottom:16 }}>"{r.text}"</p>
              <span style={{ fontSize:13, fontWeight:600, color:'#6B7280' }}>— {r.patientName}</span>
            </div>
          ))}
          {reviews.length === 0 && (
            <div style={{ gridColumn:'1/-1', textAlign:'center', padding:40, color:'#9CA3AF' }}>Отзывов пока нет</div>
          )}
        </div>
      )}

      {/* Форма */}
      <div style={{ background:'#F0FDF9', border:'1px solid #A7F3D0', borderRadius:16, padding:32, maxWidth:500, margin:'0 auto' }}>
        <h3 style={{ fontSize:18, fontWeight:700, marginBottom:20 }}>Оставить отзыв</h3>
        {sent ? (
          <div style={{ textAlign:'center', color:'#059669', fontWeight:600, padding:'20px 0' }}>
            ✓ Спасибо! Отзыв появится после проверки.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <input
              placeholder="Ваше имя" required
              value={form.patientName}
              onChange={e => setForm(f => ({ ...f, patientName: e.target.value }))}
              style={{ padding:'10px 14px', border:'1.5px solid #D1FAE5', borderRadius:8, fontSize:14, outline:'none' }}
            />
            <div style={{ display:'flex', gap:6, alignItems:'center' }}>
              <span style={{ fontSize:14, color:'#374151' }}>Оценка:</span>
              {[1,2,3,4,5].map(n => (
                <span key={n} onClick={() => setForm(f => ({ ...f, rating: n }))}
                  style={{ cursor:'pointer', fontSize:24, color: n <= form.rating ? '#F59E0B' : '#D1D5DB' }}>★</span>
              ))}
            </div>
            <textarea
              placeholder="Ваш отзыв..." required rows={4}
              value={form.text}
              onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
              style={{ padding:'10px 14px', border:'1.5px solid #D1FAE5', borderRadius:8, fontSize:14, resize:'vertical', outline:'none', fontFamily:'inherit' }}
            />
            <button type="submit" disabled={sending}
              style={{ background:'#0E7C5A', color:'white', border:'none', borderRadius:8, padding:'12px', fontSize:15, fontWeight:600, cursor:'pointer' }}>
              {sending ? 'Отправляем...' : 'Отправить отзыв'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}