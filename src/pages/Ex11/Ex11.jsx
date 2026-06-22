import { useState } from "react";
import { useForm } from "react-hook-form";

import ReturnButton from "../../components/ReturnButton";

import styles from "./Ex11.module.css";

export default function Ex11() {
  const [submittedData, setSubmittedData] = useState({});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  const onSubmit = (data) => {
    setSubmittedData(data);
  };

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 11</h1>
        <form
          className={styles.formCard}
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="name">
              Nome
            </label>
            <input
              className={styles.input}
              {...register("name")}
            />
            {errors.name && (
              <span className={styles.error}>
                Campo obrigatório
              </span>
            )}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="email">
              E-mail
            </label>
            <input
              className={styles.input}
              {...register("email")}
            />
            {errors.name && (
              <span className={styles.error}>
                Campo obrigatório
              </span>
            )}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="phone">
              Telefone
            </label>
            <input
              className={styles.input}
              {...register("phone")}
            />
            {errors.name && (
              <span className={styles.error}>
                Campo obrigatório
              </span>
            )}
          </div>

          <button
            className={styles.button}
            type="submit"
          >
            Enviar
          </button>
        </form>

        <div className={styles.resultCard}>
          <h3 className={styles.resultTitle}>
            Dados enviados
          </h3>

          <p className={styles.resultText}>
            {JSON.stringify(submittedData)}
          </p>
        </div>
      </div>
    </>
  );
}