import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export function useFavorites() {
  return useContext(FavoritesContext);
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // ⏬ Load saved favorites from localStorage and fetch full data
  useEffect(() => {
    const loadFavorites = async () => {
      const saved = JSON.parse(localStorage.getItem('favorites')) || [];
      const validCars = [];

      for (const id of saved) {
        try {
          const res = await fetch(`http://localhost:3000/api/cars/${id}`);
          if (!res.ok) continue;
          const data = await res.json();
          validCars.push({ ...data, id: data._id, title: `${data.brand} ${data.model}` });
        } catch {
          continue;
        }
      }

      setFavorites(validCars);
      localStorage.setItem('favorites', JSON.stringify(validCars.map((c) => c.id)));
    };

    loadFavorites();
  }, []);

  const toggleFavorite = (car) => {
  if (!car) return;

  const carId = car.id || car._id;
  if (!carId) {
    console.warn("⚠️ Missing car ID:", car);
    return;
  }

  setFavorites((prev) => {
    const isFav = prev.some((item) => item.id === carId);
    let updated;

    if (isFav) {
      updated = prev.filter((item) => item.id !== carId);
    } else {
      const safeBrand = car.brand || car.make || 'Unknown';
      const safeModel = car.model || '';
      const safeTitle = car.title || `${safeBrand} ${safeModel}`;

      updated = [...prev, { ...car, id: carId, title: safeTitle }];
    }

    // 💾 Всегда обновляем localStorage после изменений
    const newIds = updated.map((c) => c.id);
    localStorage.setItem('favorites', JSON.stringify(newIds));

    return updated;
  });
};

const removeFavoriteById = (idToRemove) => {
  setFavorites((prev) => {
    const updated = prev.filter((item) => item.id !== idToRemove);
    localStorage.setItem('favorites', JSON.stringify(updated.map((c) => c.id)));
    return updated;
  });
};

  // 🆕 NEW: remove by ID (used when listing is deleted)
  const removeFromFavorites = (idToRemove) => {
    setFavorites((prev) => {
      const updated = prev.filter((item) => item.id !== idToRemove);
      localStorage.setItem('favorites', JSON.stringify(updated.map((c) => c.id)));
      return updated;
    });
  };

  return (
  <FavoritesContext.Provider value={{ favorites, toggleFavorite, removeFavoriteById }}>
    {children}
  </FavoritesContext.Provider>
);
}
