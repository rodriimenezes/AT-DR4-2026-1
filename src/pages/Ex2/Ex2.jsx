import { useState } from "react";

import ReturnButton from "../../components/ReturnButton";

import styles from './Ex2.module.css'

export default function Ex2() {
  const [isRed, setIsRed] = useState(false);

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 2</h1>
        <p style={{ color: isRed ? 'red' : '', transition: 'all .3s ease-in-out' }}>
          Mudar cor do texto
        </p>
        <button onClick={() => setIsRed(!isRed)} className={styles.button}>
          Trocar cor do texto para: {isRed ? 'Preto' : 'Vermelho'}
        </button>
      </div>
    </>
  );
}