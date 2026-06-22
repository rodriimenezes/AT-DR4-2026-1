import Question from "../../components/Question";
import ReturnButton from "../../components/ReturnButton";

import styles from './Ex4.module.css';

export default function Ex4() {
  const question = 'Quais são as desvantagens de implementar um inline event?';
  const answer = 'As desvantagens de se implementar um inline event são principalmente a perda de organização do código e a dificuldade de manutenção, o que pode tornar o componente menos legível e menos reutilizável.'

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 4</h1>
        <Question question={question} answer={answer} />
      </div>
    </>
  );
}