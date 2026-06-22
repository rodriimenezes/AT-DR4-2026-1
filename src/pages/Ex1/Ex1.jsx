import Question from "../../components/Question";
import ReturnButton from "../../components/ReturnButton";

import styles from './Ex1.module.css'

export default function Ex1() {
  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 1</h1>
        <Question question={'Qual é a capital da Austrália?'} answer={'Canberra.'} />
      </div>
    </>
  )
}
