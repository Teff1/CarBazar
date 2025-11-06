import React from 'react';
import './ListingCard.css';
import { useNavigate } from 'react-router-dom';

function ListingCard({ id, title, isFavorite, onToggleFavorite, fullData }) {
  const navigate = useNavigate();

  if (!id) return null;

  return (
    <div className="card" onClick={() => navigate(`/listing/${id}`)}>
      <div className="card-image" />
      <div className="card-body">
        <div className="card-title">{title}</div>
        <button
          className="fav-button"
          onClick={(e) => {
            e.stopPropagation();
            const preparedData = {
              ...fullData,
              id: fullData.id || fullData._id,
              title: fullData.title || `${fullData.brand} ${fullData.model}`
            };
            onToggleFavorite(preparedData);
          }}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
    </div>
  );
}

export default ListingCard;