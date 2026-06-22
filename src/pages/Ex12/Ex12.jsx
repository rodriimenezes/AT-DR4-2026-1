import { useState } from "react";
import { useForm } from "react-hook-form";

import ReturnButton from "../../components/ReturnButton";

import styles from "./Ex12.module.css";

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
        <h1>Exercício 12</h1>
        <form
          className={styles.formCard}
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Nome */}
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="name">
              Nome
            </label>

            <input
              className={styles.input}
              {...register("name", {
                required: 'O campo "Nome" é obrigatório.',
              })}
            />

            {errors.name && (
              <span className={styles.error}>
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Email */}
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="email">
              E-mail
            </label>

            <input
              className={styles.input}
              {...register("email", {
                required: 'O campo "E-mail" é obrigatório.',
              })}
            />

            {errors.email && (
              <span className={styles.error}>
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Telefone */}
          <div className={styles.inputGroup}>
            <label className={styles.label} htmlFor="phone">
              Telefone
            </label>

            <input
              className={styles.input}
              {...register("phone", {
                required: 'O campo "Telefone" é obrigatório.',
                pattern: {
                  value: /^[0-9]+$/,
                  message:
                    'O campo "Telefone" aceita apenas números [0-9].',
                },
              })}
            />

            {errors.phone && (
              <span className={styles.error}>
                {errors.phone.message}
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