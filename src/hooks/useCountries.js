import { useEffect, useState } from "react";

const API_URL =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

export function useCountries() {
  const [countries, setCountries] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let ignore = false;

    const loadCountries = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        if (ignore) return;

        setCountries(
          data.map(({ cca3, name, flag, region, capital, area }) => ({
            cca3,
            name: name.common,
            flag,
            region,
            capital: capital[0],
            area,
          }))
        );
        setStatus("success");
      } catch (error) {
        console.error(error);
        if (!ignore) setStatus("error");
      }
    };

    loadCountries();

    return () => {
      ignore = true;
    };
  }, []);

  return { countries, status };
}