import { useState } from "react";
import styles from './Question.module.css'

export default function Question({ question, answer }) {
  const [answerIsActive, setAnswerIsActive] = useState(false);

  const handleClick = () => {
    setAnswerIsActive(!answerIsActive);
  }

  return (
    <div className={styles.container}>
      <div className={styles.cardsContainer}>
        <div className={styles.card}>
          {question}
        </div>
        <div className={styles.card}>
          <p 
            className={styles.answer} 
            style={{
              opacity: answerIsActive ? '100%' : '0'
            }}
          >
            {answer}
          </p>
        </div>
      </div>
      <button className={styles.button} onClick={handleClick}>
        {answerIsActive ? 'Ocultar resposta' : 'Revelar resposta'}
      </button>
    </div>
  );
}
