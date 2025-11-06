
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './ListingDetail.css';
import { useFavorites } from '../FavoritesContext';

function ListingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const { removeFavoriteById } = useFavorites();

  useEffect(() => {
    fetch(`http://localhost:3000/api/cars/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCar({
  id: data._id,
  brand: data.brand,
  model: data.model,
  registration: data.registration, 
  mileage: data.mileage,
  power: data.power,
  price: data.price,
  color: data.color,
  type: data.typeId?.name || 'Unknown',
});

      })
      .catch((err) => {
        console.error('Error fetching car:', err);
      });
  }, [id]);

const handleDelete = () => {
  if (window.confirm('Are you sure you want to delete this listing?')) {
    fetch(`http://localhost:3000/api/cars/${id}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to delete');
        removeFavoriteById(id); // 🧹 Удаляем из избранного
        navigate('/');
      })
      .catch((err) => {
        console.error('Error deleting listing:', err);
        alert('Failed to delete listing.');
      });
  }
};

  if (!car) return <div className="detail-page"><p>Loading...</p></div>;

  return (
    <div className="detail-page">
      <Link to="/" className="back-link">← Back to Listings</Link>
      <div className="detail-card">
        <div className="image-placeholder" />
        <h2>{car.brand} {car.model}</h2>
        <ul>
          <li><strong>Registration:</strong> {car.registration}</li>
          <li><strong>Mileage:</strong> {car.mileage} km</li>
          <li><strong>Power:</strong> {car.power} kW</li>
          <li><strong>Price:</strong> {car.price} Kč</li>
          <li><strong>Color:</strong> {car.color}</li>
          <li><strong>Type:</strong> {car.type}</li>
        </ul>

        <div className="button-group">
          <Link to={`/edit/${car.id}`} className="edit-btn">Edit</Link>
          <button onClick={handleDelete} className="delete-btn">Delete</button>
        </div>
      </div>
    </div>
  );
}

export default ListingDetail;
