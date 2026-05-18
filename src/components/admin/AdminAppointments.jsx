import { useAppointments } from '../../hooks/useAppointments'
import { useDoctors } from '../../hooks/useDoctors'
import { appointmentsService } from '../../services/appointmentsService'

const STATUS = {
  pending:   { label:'Ожидает',    bg:'#FEF3C7', color:'#B45309' },
  confirmed: { label:'Подтверждён', bg:'#DBEAFE', color:'#1D4ED8' },
  completed: { label:'Завершён',   bg:'#DCFCE7', color:'#15803D' },
  cancelled: { label:'Отменён',    bg:'#FEE2E2', color:'#DC2626' },
}

export default function AdminAppointments() {
  const { appointments, loading, reload } = useAppointments()
  const { doctors } = useDoctors()

  const getDoctorName = (id) => doctors.find(d => d.id === id)?.name || '—'

  const changeStatus = async (id, status) => {
    await appointmentsService.updateStatus(id, status)
    await reload()
  }

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
        <h2 style={{ fontSize:18, fontWeight:700, color:'#111827' }}>
          Записи <span style={{ color:'#6B7280', fontWeight:400, fontSize:15 }}>({appointments.length})</span>
        </h2>
        <div style={{ display:'flex', gap:8 }}>
          {Object.entries(STATUS).map(([k, v]) => (
            <span key={k} style={{ padding:'4px 10px', borderRadius:20, fontSize:12, fontWeight:600, background:v.bg, color:v.color }}>
              {appointments.filter(a => a.status === k).length} {v.label}
            </span>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign:'center', padding:40, color:'#6B7280' }}>Загрузка...</div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {appointments.map(a => {
            const s = STATUS[a.status] || STATUS.pending
            return (
              <div key={a.id} style={{ background:'white', border:'1px solid #E5E7EB', borderRadius:12, padding:'16px 20px' }}>
                <div style={{ display:'flex', alignItems:'flex-start', gap:16, flexWrap:'wrap' }}>
                  <div style={{ flex:1, minWidth:200 }}>
                    <div style={{ fontWeight:600, color:'#111827', fontSize:15 }}>{a.patientName}</div>
                    <div style={{ fontSize:13, color:'#6B7280', marginTop:2 }}>{a.patientPhone}</div>
                    {a.complaint && <div style={{ fontSize:13, color:'#9CA3AF', marginTop:4, fontStyle:'italic' }}>"{a.complaint}"</div>}
                  </div>
                  <div style={{ flex:1, minWidth:160 }}>
                    <div style={{ fontSize:13, fontWeight:500, color:'#374151' }}>{getDoctorName(a.doctorId)}</div>
                    <div style={{ fontSize:13, color:'#6B7280', marginTop:2 }}>{a.date} · {a.time}</div>
                    <div style={{ fontSize:12, color:'#9CA3AF', marginTop:2 }}>{a.visitType}</div>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8 }}>
                    <span style={{ padding:'4px 12px', borderRadius:20, fontSize:12, fontWeight:600, background:s.bg, color:s.color }}>
                      {s.label}
                    </span>
                    <select
                      value={a.status}
                      onChange={e => changeStatus(a.id, e.target.value)}
                      style={{ padding:'6px 10px', border:'1.5px solid #E5E7EB', borderRadius:8, fontSize:12, cursor:'pointer', outline:'none' }}
                    >
                      {Object.entries(STATUS).map(([k, v]) => (
                        <option key={k} value={k}>{v.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )
          })}
          {appointments.length === 0 && (
            <div style={{ textAlign:'center', padding:40, color:'#9CA3AF' }}>Записей нет</div>
          )}
        </div>
      )}
    </div>
  )
}