import SectionTitle from "../../ui/SectionTitle";
import styles from "./about.module.css";

function AboutSection() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <SectionTitle
          title="О нас «Ден Сооулук»"
          subtitle="Медицинский центр, ориентированный на пациента, предоставляющий качественную медицинскую помощь с заботой и добросовестностью."
        />
        <div className={styles.content}>
          <p className={styles.text}>
          Наша клиника создана с одной целью: обеспечить доступное и
            качественное медицинское обслуживание для каждого пациента. Мы сочетаем профилактическую
            медицину, консультации специалистов и четкое общение, чтобы семьи
            чувствовали себя уверенно при каждом посещении.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
