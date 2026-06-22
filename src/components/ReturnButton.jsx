import { Link } from 'react-router';
import styles from './ReturnButton.module.css'

export default function ReturnButton() {
  return (
    <Link to={'/'}>
      <button class={styles.returnBtn}>
        <span class={styles.arrow}>&larr;</span> Voltar
      </button>
    </Link>
  );
}