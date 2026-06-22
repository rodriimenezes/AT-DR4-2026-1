import { fakerPT_BR as faker } from '@faker-js/faker';
import { useMemo, useState } from 'react';

import ReturnButton from '../../components/ReturnButton';

import styles from './Ex7.module.css';

const productsArray = Array.from({ length: 100 }, () => ({
  id: faker.string.uuid(),
  name: faker.commerce.productName(),
}));

export default function Ex7() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  }

  const filteredProducts = useMemo(() => {
    const term = searchTerm.toLowerCase();

    return productsArray.filter(product =>
      product.name.toLowerCase().startsWith(term)
    );
  }, [searchTerm]);

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 7</h1>
        <div className={styles.searchWrapper}>
          <label htmlFor="searchTerm" className={styles.label}>Pesquisar: </label>
          <input type="text" name="searchTerm" id="searchTerm" value={searchTerm} onChange={handleChange} className={styles.input} />
        </div>
        <div className={styles.listContainer}>
          <ul className={styles.list}>
            {filteredProducts.map(product => (
              <li key={product.id} className={styles.listItem}>
                {product.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}