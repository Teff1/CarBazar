
import React from 'react';
import ListingCard from '../components/ListingCard';
import { useFavorites } from '../FavoritesContext';

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  const isInFavorites = (id) => favorites.some((item) => item.id === id);

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>My Favorite Listings</h1>

      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <div className="card-container">
          {favorites
  .filter((item) => item.id)
  .map((item) => (
    <ListingCard
  key={item.id || item._id}
  id={item.id || item._id}
  title={item.title || `${item.brand || ''} ${item.model || ''}`}
  isFavorite={true}
  onToggleFavorite={() =>
    toggleFavorite({
      ...item,
      id: item.id || item._id,
      title: item.title || `${item.brand || ''} ${item.model || ''}`,
    })
  }
  fullData={{
    ...item,
    id: item.id || item._id,
    title: item.title || `${item.brand || ''} ${item.model || ''}`,
  }}
/>
))}

        </div>
      )}
    </div>
  );
}

export default Favorites;
