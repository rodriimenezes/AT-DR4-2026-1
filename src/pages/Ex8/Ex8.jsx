import { useEffect, useState } from "react";

import ReturnButton from "../../components/ReturnButton";

import styles from './Ex8.module.css';

const URL = 'https://www.themealdb.com/api/json/v1/1/categories.php';

export default function Ex8() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [mealCategories, setMealCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState({ id: -1 });

  useEffect(() => {
    setIsLoading(true);
    async function fetchData() {
      try {
        const response = await fetch(URL);

        if (!response.ok) {
          throw new Error('Error status:', response.status);
        }

        const data = await response.json();
        setMealCategories(data.categories);

      } catch (error) {
        console.error('Error:', error);
        setErrorMessage(error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  const handleChange = (e) => {
    const id = e.target.value - 1;
    setSelectedCategory(mealCategories[id]);
  }

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 8</h1>
        <div className={styles.selectWrapper}>
          <label className={styles.label}>Categorias</label>

          <select
            className={styles.select}
            value={selectedCategory.id || -1}
            onChange={handleChange}
          >
            <option value={-1} disabled>
              Escolha uma categoria
            </option>

            {mealCategories.map(category => (
              <option
                key={category.idCategory}
                value={category.idCategory}
              >
                {category.strCategory}
              </option>
            ))}
          </select>
        </div>

        {isLoading && <p className={styles.loading}>Carregando...</p>}

        {errorMessage && (
          <p className={styles.error}>{errorMessage}</p>
        )}

        {selectedCategory.strCategory && (
          <div className={styles.card}>
            <h2 className={styles.title}>
              {selectedCategory.strCategory}
            </h2>

            <img
              className={styles.image}
              src={selectedCategory.strCategoryThumb}
              alt={selectedCategory.strCategory}
            />

            <p className={styles.description}>
              {selectedCategory.strCategoryDescription}
            </p>
          </div>
        )}
      </div>
    </>
  );
}