
import React, { useEffect, useState } from 'react';
import ListingCard from '../components/ListingCard';
import { useFavorites } from '../FavoritesContext';

function Listings() {
  const [listings, setListings] = useState([]);
  const { favorites, toggleFavorite } = useFavorites();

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
          mileage: car.mileage,
          power: car.power,
          color: car.color,
          price: car.price,
        }));
        setListings(mapped);
      })
      .catch((err) => {
        console.error('Failed to fetch cars:', err);
      });
  }, []);

  const isInFavorites = (id) => favorites.some((item) => item.id === id);

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>All Listings</h1>

      {listings.length === 0 ? (
        <p>No listings found.</p>
      ) : (
        <div className="card-container">
          {listings.map((item) => (
            <ListingCard
  key={item.id}
  id={item.id}
  title={item.title}
  isFavorite={isInFavorites(item.id)}
  onToggleFavorite={() =>
  toggleFavorite({
    ...item,
    id: item.id || item._id,
    title: item.title || `${item.make || item.brand || 'Unknown'} ${item.model || ''}`
  })
}
  fullData={{
    ...item,
    id: item.id,
    title: item.title || `${item.brand || 'Unknown'} ${item.model || ''}`
  }}
/>

          ))}
        </div>
      )}
    </div>
  );
}

export default Listings;
