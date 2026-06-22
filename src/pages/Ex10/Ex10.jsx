import { useState } from "react";
import ReturnButton from "../../components/ReturnButton";

import styles from './Ex10.module.css';

const initialState = { name: '', email: '', phone: '' };

export default function Ex10() {
  const [formData, setFormData] = useState(initialState);
  const [submittedData, setSubmittedData] = useState(initialState);

  const isFormFilled = () => {
    return formData.name.trim() && formData.email.trim() && formData.phone.trim();
  }

  const isPhoneNumeric = () => {
    return /^[0-9]+$/.test(formData.phone);
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormFilled()) {
      setSubmittedData(initialState);
      return;
    }

    if (!isPhoneNumeric()) {
      setSubmittedData(initialState);
      return;
    }

    setSubmittedData(formData);
  }

  const handleChange = (e, key) => {
    const newValue = e.target.value;
    setFormData({ ...formData, [key]: newValue });
  }

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 10</h1>
        <form className={styles.formCard} onSubmit={handleSubmit}>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="name">
              Nome
            </label>
            <input
              className={styles.input}
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => handleChange(e, "name")}
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="email">
              E-mail
            </label>
            <input
              className={styles.input}
              type="text"
              id="email"
              value={formData.email}
              onChange={(e) => handleChange(e, "email")}
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="phone">
              Telefone
            </label>
            <input
              className={styles.input}
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={(e) => handleChange(e, "phone")}
            />
          </div>

          <button className={styles.button} type="submit">
            Enviar
          </button>
        </form>

        <div className={styles.resultCard}>
          <h3 className={styles.resultTitle}>Dados enviados</h3>
          <p className={styles.resultText}>
            {JSON.stringify(submittedData)}
          </p>
        </div>
      </div>
    </>
  );
}