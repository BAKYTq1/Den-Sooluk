  import { useReviews } from '../../../hooks/useReviews'
  import { reviewsService } from '../../../services/reviewsService'
  import SectionTitle from '../../ui/SectionTitle'
  import ReviewCard from './ReviewCard'
  import styles from './reviews.module.css'
  import { useState } from 'react'

  function ReviewsSection() {
    const { reviews, loading, reload } = useReviews(false)
    const [form, setForm] = useState({ patientName: '', text: '', rating: 5 })
    const [sending, setSending] = useState(false)
    const [sent, setSent] = useState(false)

    const handleSubmit = async (e) => {
      e.preventDefault()
      if (!form.patientName || !form.text) return
      setSending(true)
      await reviewsService.add(form)
      setSent(true)
      setSending(false)
      setForm({ patientName: '', text: '', rating: 5 })
    }

    return (
      <section id="reviews" className="section">
        <div className="container">
          <SectionTitle
            title="Отзывы пациентов"
            subtitle="Что говорят наши пациенты об обслуживании в «Ден Соолук»."
          />

          {loading ? (
            <div style={{ textAlign: 'center', color: '#6B7280', padding: 40 }}>Жүктөлүүдө...</div>
          ) : (
       <div className={styles.grid}>
  {reviews.map((review) => (
    <div key={review.id} style={{ scrollSnapAlign: 'start' }}>
      <ReviewCard
        patient={review.patientName}
        quote={review.text}
        rating={review.rating}
      />
    </div>
  ))}
</div>
          )}

          {/* Форма отзыва */}
          <div style={{
            marginTop: 56, background: '#F0FDF9',
            border: '1px solid #A7F3D0', borderRadius: 16, padding: 32,
            maxWidth: 540, marginLeft: 'auto', marginRight: 'auto'
          }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 20 }}>
              Оставить отзыв
            </h3>

            {sent ? (
              <div style={{ textAlign: 'center', color: '#059669', fontWeight: 600, padding: '20px 0' }}>
                ✓ Отзыв отправлен! После проверки он появится на сайте.
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <input
                  placeholder="Ваше имя"
                  value={form.patientName}
                  onChange={e => setForm({ ...form, patientName: e.target.value })}
                  style={{ padding: '10px 14px', border: '1.5px solid #D1FAE5', borderRadius: 8, fontSize: 14, outline: 'none' }}
                  required
                />

                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 14, color: '#374151' }}>Оценка:</span>
                  {[1,2,3,4,5].map(n => (
                    <span
                      key={n}
                      onClick={() => setForm({ ...form, rating: n })}
                      style={{ cursor: 'pointer', fontSize: 22, color: n <= form.rating ? '#F59E0B' : '#D1D5DB' }}
                    >★</span>
                  ))}
                </div>

                <textarea
                  placeholder="Ваш отзыв..."
                  value={form.text}
                  onChange={e => setForm({ ...form, text: e.target.value })}
                  rows={4}
                  style={{ padding: '10px 14px', border: '1.5px solid #D1FAE5', borderRadius: 8, fontSize: 14, resize: 'vertical', outline: 'none', fontFamily: 'inherit' }}
                  required
                />

                <button
                  type="submit"
                  disabled={sending}
                  style={{ background: '#0E7C5A', color: 'white', border: 'none', borderRadius: 8, padding: '12px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
                >
                  {sending ? 'Отправляется...' : 'Отправить отзыв'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    )
  }

  export default ReviewsSection