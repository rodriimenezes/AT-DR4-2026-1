import { Link } from "react-router";

import styles from "./Home.module.css";

export default function HomePage() {
  const pathsArray = Array.from({ length: 12 }, (_, index) => ({
    id: index,
    name: `Exercício ${index + 1}`,
    path: `/ex-${index + 1}`,
  }));

  const formData = {
    name: "João Silva",
    email: "joao.silva@example.com",
    phone: "999999999",
  };

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <h1>ASSESSMENT - Desenvolvimento Web com React</h1>
        <h2>Aluno: Rodrigo Menezes Campos da Paz</h2>
      </div>

      <div className={styles.listContainer}>
        <ul className={styles.list}>
          {pathsArray.map((path) => (
            <div key={path.id}>
              <li className={styles.listItem}>
                <Link className={styles.link} to={path.path}>
                  {`${path.name}${
                    path.id === 4 ? " (Checkbox Desativado)" : ""
                  }`}
                </Link>
              </li>

              {path.path === "/ex-5" && (
                <li className={styles.listItem}>
                  <Link
                    className={styles.linkSecondary}
                    to={`${path.path}?adminSelected=true`}
                  >
                    {`${path.name} (Checkbox ativado)`}
                  </Link>
                </li>
              )}

              {path.path === "/ex-6" && (
                <li className={styles.listItem}>
                  <Link
                    className={styles.linkSecondary}
                    to={`${path.path}?country=brazil`}
                  >
                    {`${path.name} (Brasil selecionado)`}
                  </Link>
                </li>
              )}

              {path.path === "/ex-9" && (
                <li className={styles.listItem}>
                  <Link
                    className={styles.linkSecondary}
                    to={path.path}
                    state={{ initialData: formData }}
                  >
                    {`${path.name} (Formulário preenchido)`}
                  </Link>
                </li>
              )}
            </div>
          ))}
        </ul>
      </div>
    </div>
  );
}