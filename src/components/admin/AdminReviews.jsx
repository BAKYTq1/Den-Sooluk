import { useReviews } from '../../hooks/useReviews'
import { reviewsService } from '../../services/reviewsService'

export default function AdminReviews() {
  const { reviews, loading, reload } = useReviews(true)

  const handleApprove = async (id) => {
    await reviewsService.approve(id)
    await reload()
  }

  const handleDelete = async (id) => {
    if (!confirm('Удалить отзыв?')) return
    await reviewsService.delete(id)
    await reload()
  }

  const pending = reviews.filter(r => !r.approved)
  const approved = reviews.filter(r => r.approved)

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
        <h2 style={{ fontSize:18, fontWeight:700, color:'#111827' }}>
          Отзывы <span style={{ color:'#6B7280', fontWeight:400, fontSize:15 }}>({reviews.length})</span>
        </h2>
        <div style={{ display:'flex', gap:8 }}>
          <span style={{ padding:'4px 12px', borderRadius:20, fontSize:12, fontWeight:600, background:'#FEF3C7', color:'#B45309' }}>
            {pending.length} ожидают
          </span>
          <span style={{ padding:'4px 12px', borderRadius:20, fontSize:12, fontWeight:600, background:'#DCFCE7', color:'#15803D' }}>
            {approved.length} одобрено
          </span>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign:'center', padding:40, color:'#6B7280' }}>Загрузка...</div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {reviews.map(r => (
            <div key={r.id} style={{ background:'white', border:`1px solid ${r.approved ? '#E5E7EB' : '#FCD34D'}`, borderRadius:12, padding:'16px 20px', display:'flex', gap:16, alignItems:'flex-start' }}>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
                  <span style={{ fontWeight:600, color:'#111827' }}>{r.patientName}</span>
                  <span style={{ fontSize:14, color:'#F59E0B' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                  <span style={{ padding:'2px 8px', borderRadius:20, fontSize:11, fontWeight:600, background: r.approved ? '#DCFCE7' : '#FEF3C7', color: r.approved ? '#15803D' : '#B45309' }}>
                    {r.approved ? 'Одобрен' : 'На проверке'}
                  </span>
                </div>
                <p style={{ fontSize:14, color:'#374151', lineHeight:1.6 }}>{r.text}</p>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:8, flexShrink:0 }}>
                {!r.approved && (
                  <button onClick={() => handleApprove(r.id)} style={{ background:'#DCFCE7', color:'#15803D', border:'none', borderRadius:8, padding:'8px 14px', cursor:'pointer', fontSize:13, fontWeight:600, whiteSpace:'nowrap' }}>
                    ✓ Одобрить
                  </button>
                )}
                <button onClick={() => handleDelete(r.id)} style={{ background:'#FEE2E2', color:'#DC2626', border:'none', borderRadius:8, padding:'8px 14px', cursor:'pointer', fontSize:13, fontWeight:600 }}>
                  🗑️ Удалить
                </button>
              </div>
            </div>
          ))}
          {reviews.length === 0 && (
            <div style={{ textAlign:'center', padding:40, color:'#9CA3AF' }}>Отзывов нет</div>
          )}
        </div>
      )}
    </div>
  )
}