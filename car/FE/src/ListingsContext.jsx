
import React, { createContext, useContext, useState, useEffect } from 'react';

const ListingsContext = createContext();

export function useListings() {
  return useContext(ListingsContext);
}

export function ListingsProvider({ children }) {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/cars')
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((car) => ({
          id: car._id,
          title: `${car.brand} ${car.model}`,
          make: car.brand,
          model: car.model,
          registration: car.year ? `??/${car.year}` : '',
          year: car.year,
          mileage: car.mileage,
          power: car.power,
          color: car.color,
          price: car.price,
          typeId: car.typeId,
        }));
        setListings(mapped);
      })
      .catch((err) => console.error('Failed to fetch cars:', err));
  }, []);

  const addListing = (newCar) => {
    fetch('http://localhost:3000/api/cars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCar),
    })
      .then((res) => res.json())
      .then((data) => {
        const mapped = {
          id: data._id,
          title: `${data.brand} ${data.model}`,
          make: data.brand,
          model: data.model,
          registration: data.year ? `??/${data.year}` : '',
          year: data.year,
          mileage: data.mileage,
          power: data.power,
          color: data.color,
          price: data.price,
          typeId: data.typeId,
        };
        setListings((prev) => [...prev, mapped]);
      })
      .catch((err) => console.error('Failed to add listing:', err));
  };

  return (
    <ListingsContext.Provider value={{ listings, addListing }}>
      {children}
    </ListingsContext.Provider>
  );
}
