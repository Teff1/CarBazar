
import React, { useState, useEffect } from 'react';
import './AddListing.css';
import { useListings } from '../ListingsContext';
import { useNavigate } from 'react-router-dom';

function AddListing() {
  const [car, setCar] = useState({
    make: '',
    model: '',
    registrationYear: '',
    power: '',
    mileage: '',
    color: '',
    customColor: '',
    price: '',
    typeId: '',
  });

  const navigate = useNavigate();
  const [carTypes, setCarTypes] = useState([]);
  const { addListing } = useListings();

  useEffect(() => {
    fetch('http://localhost:3000/api/car-types')
      .then((res) => res.json())
      .then((data) => setCarTypes(data))
      .catch((err) => console.error('Failed to load car types:', err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCar((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const currentYear = new Date().getFullYear();
  const { make, model, registrationYear, mileage, typeId, price, power } = car;

  if (!make || !model || !registrationYear || !mileage || !typeId || !price) {
    alert('Please fill in all required fields (*)');
    return;
  }

  // 🔐 Валидация года от 1900 до текущего
  if (!/^(19|20)\d{2}$/.test(registrationYear)) {
    alert('Registration year must be a 4-digit number between 1900 and the current year.');
    return;
  }

  const regYear = parseInt(registrationYear, 10);
  if (regYear < 1900 || regYear > currentYear) {
    alert(`Registration year must be between 1900 and ${currentYear}.`);
    return;
  }

  // 🔐 Валидация пробега, цены, мощности
  if (parseFloat(mileage) < 0) {
    alert('Mileage cannot be negative.');
    return;
  }

  if (parseFloat(price) < 0) {
    alert('Price cannot be negative.');
    return;
  }

  if (power && parseFloat(power) < 0) {
    alert('Power cannot be negative if specified.');
    return;
  }

  const fullColor = car.color === 'Custom' ? car.customColor : car.color;

  const listing = {
    brand: make,
    model,
    registration: `${car.registrationMonth}/${registrationYear}`,
    mileage: parseFloat(mileage),
    power: parseFloat(power),
    price: parseFloat(price),
    color: fullColor,
    typeId,
  };

  console.log('Submitting:', listing);
  addListing(listing);
  alert('Listing created!');
  navigate('/');
};



const handleCancel = () => {
  navigate('/'); // переход на главную
};

  return (
    <form className="add-listing-form" onSubmit={handleSubmit}>
      <h2>Add New Listing</h2>

      <label>
        Make*:
        <input type="text" name="make" value={car.make} onChange={handleChange} required />
      </label>

      <label>
        Model*:
        <input type="text" name="model" value={car.model} onChange={handleChange} required />
      </label>

      <label>
      <label>        Registration Month*:        <input          type="text"          name="registrationMonth"          value={car.registrationMonth}          onChange={(e) => {            let value = e.target.value.replace(/\D/g, "");            if (parseInt(value) < 1) value = "01";            if (parseInt(value) > 12) value = "12";            value = value.padStart(2, "0");            setCar((prev) => ({ ...prev, registrationMonth: value }));          }}          placeholder="MM"          required        />      </label>
      <label>        Registration Year*:        <input          type="text"          name="registrationYear"          value={car.registrationYear}          onChange={(e) => {            let value = e.target.value.replace(/\D/g, "");            const currentYear = new Date().getFullYear();            if (parseInt(value) > currentYear) value = currentYear.toString();            value = value.slice(0, 4);            setCar((prev) => ({ ...prev, registrationYear: value }));          }}          placeholder="YYYY"          required        />      </label>
        Power:
        <input
          type="number"
          name="power"
          value={car.power}
          onChange={handleChange}
          placeholder="kW"
        />
      </label>

      <label>
        Mileage*:
        <input
          type="number"
          name="mileage"
          value={car.mileage}
          onChange={handleChange}
          placeholder="e.g. 75000"
          required
        />
      </label>

      <label>
        Price*:
        <input
          type="number"
          name="price"
          value={car.price}
          onChange={handleChange}
          placeholder="e.g. 300000"
          required
        />
      </label>

      <label>
        Color:
        <select name="color" value={car.color} onChange={handleChange}>
          <option value="">Select a color</option>
          <option value="Black">Black</option>
          <option value="White">White</option>
          <option value="Silver">Silver</option>
          <option value="Blue">Blue</option>
          <option value="Red">Red</option>
          <option value="Custom">Custom / Other</option>
        </select>
      </label>

      {car.color === 'Custom' && (
        <label>
          Enter custom color:
          <input
            type="text"
            name="customColor"
            value={car.customColor}
            onChange={handleChange}
            placeholder="e.g. Wrapped Camouflage"
          />
        </label>
      )}

      <label>
        Type*:
        <select name="typeId" value={car.typeId} onChange={handleChange} required>
          <option value="">Select type</option>
          {carTypes.map((type) => (
            <option key={type._id} value={type._id}>
              {type.name}
            </option>
          ))}
        </select>
      </label>

      <div className="form-buttons">
        <button type="submit" className="create">Create</button>
        <button type="button" className="cancel" onClick={handleCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default AddListing;
