import { useEffect, useState } from "react";

const STORAGE_KEY = "country-favorites";

const loadFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
};

export function useFavorites() {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (code) => {
    setFavorites((current) =>
      current.includes(code)
        ? current.filter((fav) => fav !== code)
        : [...current, code]
    );
  };

  return { favorites, toggleFavorite };
}