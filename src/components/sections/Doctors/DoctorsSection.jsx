import { useDoctors } from '../../../hooks/useDoctors'
import SectionTitle from '../../ui/SectionTitle'
import DoctorCard from './DoctorCard'
import styles from './doctors.module.css'

function DoctorsSection() {
  const { doctors, loading, error } = useDoctors()

  return (
    <section id="doctors" className="section">
      <div className="container">
        <SectionTitle
          title="Познакомьтесь с нашими врачами"
          subtitle="Квалифицированные специалисты, стремящиеся поставить точный диагноз и назначить индивидуальное лечение."
        />

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
            Жүктөлүүдө...
          </div>
        )}

        {error && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#DC2626' }}>
            Ката: {error}
          </div>
        )}

        {!loading && !error && doctors.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
            Дарыгерлер жок
          </div>
        )}

        <div className={styles.grid}>
          {doctors.map((doctor) => (
  <DoctorCard
    key={doctor.id}
    id={doctor.id}
    name={doctor.name}
    specialty={doctor.specialty}
    experience={doctor.experience}
    rating={doctor.rating}
    price={doctor.price}
    available={doctor.available}
    workStart={doctor.workStart}
    workEnd={doctor.workEnd}
    schedule={doctor.schedule}
  />
))}
        </div>
      </div>
      
    </section>
  )
}

export default DoctorsSection