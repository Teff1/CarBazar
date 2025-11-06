
import React, { useEffect, useState } from 'react';
import ListingCard from '../components/ListingCard';
import { useFavorites } from '../FavoritesContext';
import { useLocation } from 'react-router-dom';

function FilteredListings() {
  const [listings, setListings] = useState([]);
  const { favorites, toggleFavorite } = useFavorites();
  const location = useLocation();

  useEffect(() => {
    fetch(`http://localhost:3000/api/cars${location.search}`)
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
        console.error('Failed to fetch filtered cars:', err);
      });
  }, [location.search]);

  const isInFavorites = (id) => favorites.some((fav) => fav.id === id);

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Filtered Listings</h1>

      {listings.length === 0 ? (
        <p>No matches found.</p>
      ) : (
        <div className="card-container">
          {listings.map((item) => (
            <ListingCard
              key={item.id}
              id={item.id}
              title={item.title}
              isFavorite={isInFavorites(item.title)}
              onToggleFavorite={() => toggleFavorite(item.title)}
              fullData={item}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default FilteredListings;
