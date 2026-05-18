import Input from "../../ui/Input";
import Button from "../../ui/Button";
import useForm from "../../../hooks/useForm";
import { validateContactForm } from "../../../utils/validators";
import styles from "./contact.module.css";

const initialValues = {
  name: "",
  phone: "",
  email: "",
  message: ""
};

function ContactForm() {
  const { values, errors, isSubmitted, handleChange, handleSubmit } = useForm(
    initialValues,
    validateContactForm
  );

  const onSubmit = async () => {
    const BOT_TOKEN = "7547777912:AAGGgeEnSc5i1IjErnKo2sD3vDjuzMPrthY";

    const CHAT_IDS = [
      "8323218319",
      "7970641391"
    ];

    const text = `
📥 Новая заявка!
👤 Имя: ${values.name}
📞 Телефон: ${values.phone}
📧 Email: ${values.email}
💬 Сообщение: ${values.message || "нет"}
    `;

    const sendMessage = async (chatId) => {
      const res = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            chat_id: chatId,
            text
          })
        }
      );

      const data = await res.json();
      console.log("Telegram response for", chatId, data);

      return data;
    };

    try {
      const results = await Promise.all(
        CHAT_IDS.map((id) => sendMessage(id))
      );

      const allOk = results.every((r) => r.ok);

      if (allOk) {
        alert("✅ Ваша заявка отправлена!");
      } else {
        alert("❌ Ошибка: один из получателей не получил сообщение");
      }
    } catch (error) {
      console.error("Send error:", error);
      alert("🚀 Ошибка соединения");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>

      <div className={styles.fieldGroup}>
        <label htmlFor="name" className={styles.label}>Имя</label>
        <Input
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Введите своё имя"
          className={errors.name ? styles.inputError : ""}
        />
        {errors.name && <p className={styles.errorText}>{errors.name}</p>}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="phone" className={styles.label}>Телефон</label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          placeholder="+996 XXX XX XX XX"
          className={errors.phone ? styles.inputError : ""}
        />
        {errors.phone && <p className={styles.errorText}>{errors.phone}</p>}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="email" className={styles.label}>Email</label>
        <Input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          placeholder="example@mail.com"
          className={errors.email ? styles.inputError : ""}
        />
        {errors.email && <p className={styles.errorText}>{errors.email}</p>}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="message" className={styles.label}>
          Сообщение (необязательно)
        </label>
        <textarea
          id="message"
          name="message"
          className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
          value={values.message}
          onChange={handleChange}
          placeholder="Опишите вашу проблему или задайте вопрос"
        />
      </div>

      <Button type="submit" className={styles.submitBtn}>
        Записаться на прием
      </Button>

      {isSubmitted && !Object.keys(errors).length && (
        <p className={styles.successMessage}>
          Спасибо! Мы свяжемся с вами в ближайшее время.
        </p>
      )}
    </form>
  );
}

export default ContactForm;