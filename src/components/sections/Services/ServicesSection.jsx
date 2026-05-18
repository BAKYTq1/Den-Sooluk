import { useState, useEffect } from 'react'
import { servicesService } from '../../../services/servicesService'
import SectionTitle from '../../ui/SectionTitle'
import ServiceCard from './ServiceCard'
import styles from './services.module.css'

function ServicesSection() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    servicesService.getAll()
      .then(setServices)
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="services" className="section">
      <div className="container">
        <SectionTitle
          title="Наши услуги"
          subtitle="Комплексные программы медицинского обслуживания, разработанные для поддержания вашего здоровья."
        />
        {loading ? (
          <div style={{ textAlign: 'center', color: '#6B7280', padding: 40 }}>
            Жүктөлүүдө...
          </div>
        ) : (
          <div className={styles.grid}>
            {services.map(service => (
              <ServiceCard
                key={service.id}
                title={service.name}
                description={service.description}
                price={service.price}
                duration={service.duration}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ServicesSection