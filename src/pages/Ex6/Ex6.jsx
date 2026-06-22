import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import ReturnButton from "../../components/ReturnButton";

import styles from './Ex6.module.css';

const URL = 'https://restcountries.com/v3.1/all?fields=name';

export default function Ex6() {
  const [searchParams] = useSearchParams();
  const initialCountry = searchParams.get("country") || "";

  const [value, setValue] = useState(initialCountry);
  
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    async function fetchData() {
      try {
        const response = await fetch(URL);

        if (!response.ok) {
          throw new Error('Status code: ', response.status);
        }

        const data = await response.json();
        const countriesCommonName = data.map(country => country.name.common).sort();

        setCountries(countriesCommonName);

      } catch (error) {
        console.error('Error:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleChange = (e) => {
    setValue(e.target.value)
  }

  return (
    <>
      <ReturnButton />
      <div className={styles.container}>
        <h1>Exercício 6</h1>
        <select name="countries" id="countries" value={value} onChange={handleChange} className={styles.select}>
          <option value="" disabled={true}>Escolha um país</option>
          {countries.map((name, index) => (
            <option value={name.toLowerCase()} key={`${index}_${name}`}>{name}</option>
          ))}
        </select>
      </div>
    </>
  );
}