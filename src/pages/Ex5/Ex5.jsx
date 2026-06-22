import { useState, useEffect } from "react";

import ReturnButton from '../../components/ReturnButton';

import styles from './Ex5.module.css';
import { useSearchParams } from "react-router";

export default function Ex5() {
  const [searchParams] = useSearchParams();
  const adminSelected = searchParams.get("adminSelected") === 'true';

  const [checkboxIsActive, setCheckboxIsActive] = useState(adminSelected);

  useEffect(() => {
    setCheckboxIsActive(adminSelected);
  }, [adminSelected]);

  const handleChange = () => setCheckboxIsActive(!checkboxIsActive);

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 5</h1>
        <p>
          O usuário atual é {checkboxIsActive ? 'Administrador' : 'Colaborador'}
        </p>
        <div>
          <label htmlFor="is_admin">Administrador </label>
          <input type="checkbox" name="is_admin" id="is_admin" onChange={handleChange} checked={checkboxIsActive}/>
        </div>
      </div>
    </>
  );
}