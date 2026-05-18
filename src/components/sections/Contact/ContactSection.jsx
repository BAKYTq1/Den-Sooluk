import SectionTitle from '../../ui/SectionTitle'
import ContactForm from './ContactForm'
import styles from './contact.module.css'

function ContactSection() {
  return (
    <section id="contact" className={`section ${styles.section}`}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.panel}>
          <SectionTitle
            title="Свяжитесь с нами"
            subtitle="Запишитесь на прием, задайте вопросы или закажите обратный звонок от нашей команды."
          />
          <p className={styles.text}>
          Адрес: проспект Чуй, 10, Бишкек
            <br />
            Телефон: +996 709 999 999
            <br />
            Электронная почта: info@densooluk.kg
          </p>
        </div>
        <div className={styles.panel}>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export default ContactSection
