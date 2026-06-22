import { useState } from "react";

import ReturnButton from "../../components/ReturnButton";

import styles from './Ex3.module.css';

const HEX_LIMIT = 16777215;

export default function Ex3() {
  const [color, setColor] = useState('#000000');

  const handleGenerateColorHex = () => {
    const randomInt = Math.floor(Math.random() * HEX_LIMIT);
    const hexString = randomInt.toString(16);
    setColor(`#${hexString.padStart(6, '0')}`);
  }

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 3</h1>
        <p style={{ color: color, transition: 'all .3s ease-in-out' }}>
          Cor gerada: {color}
        </p>
        <button onClick={handleGenerateColorHex} className={styles.button}>
          Gerar nova cor
        </button>
      </div>
    </>
  );
}