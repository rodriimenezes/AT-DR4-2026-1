import { useState, useEffect } from "react";
import { useLocation } from "react-router";

import ReturnButton from "../../components/ReturnButton";

import styles from "./ex9.module.css";

export default function Ex9() {
  const location = useLocation();
  const initialData = location.state?.initialData;


  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [submittedData, setSubmittedData] = useState(formData);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
      setSubmittedData(initialData);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  const handleChange = (e, key) => {
    const newValue = e.target.value;
    setFormData({ ...formData, [key]: newValue });
  };

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 9</h1>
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