import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './AddListing.css';

function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [carTypes, setCarTypes] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/api/cars/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const [month, year] = data.registration?.split('/') || ['01', '2020'];
        setCar({
          brand: data.brand,
          model: data.model,
          registrationMonth: month,
          registrationYear: year,
          power: data.power?.toString() || '',
          mileage: data.mileage.toString(),
          color: data.color,
          customColor: '',
          price: data.price.toString(),
          typeId: data.typeId?._id || data.typeId || '',
        });
      })
      .catch((err) => {
        console.error('Failed to load car:', err);
      });

    fetch('http://localhost:3000/api/car-types')
      .then((res) => res.json())
      .then((data) => setCarTypes(data))
      .catch((err) => console.error('Failed to load car types:', err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCar((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const currentYear = new Date().getFullYear();
    const {
      brand,
      model,
      registrationMonth,
      registrationYear,
      mileage,
      power,
      price,
      typeId,
      color,
      customColor,
    } = car;

    if (!brand || !model || !registrationMonth || !registrationYear || !mileage || !typeId || !price) {
      alert('Please fill in all required fields (*) including registration month and year.');
      return;
    }

    if (!/^(0[1-9]|1[0-2])$/.test(registrationMonth)) {
      alert('Registration month must be between 01 and 12.');
      return;
    }

if (!/^(19|20)\d{2}$/.test(registrationYear)) {
  alert('Registration year must be a 4-digit number between 1900 and the current year.');
  return;
}

if (parseInt(registrationYear, 10) < 1900) {
  alert('Registration year must be no earlier than 1900.');
  return;
}


    const regYear = parseInt(registrationYear, 10);
    if (regYear < 1900 || regYear > currentYear) {
      alert(`Registration year must be between 1900 and ${currentYear}.`);
      return;
    }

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

    const finalColor = color === 'Custom' ? customColor : color;

    const payload = {
      brand,
      model,
      registration: `${registrationMonth}/${registrationYear}`,
      mileage: parseFloat(mileage),
      power: parseFloat(power),
      price: parseFloat(price),
      color: finalColor,
      typeId,
    };

    try {
      const res = await fetch(`http://localhost:3000/api/cars/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to update listing');
      alert('Listing updated!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Error updating listing.');
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (!car) return <p style={{ padding: '2rem' }}>Loading...</p>;

  return (
    <form className="add-listing-form" onSubmit={handleSubmit}>
      <h2>Edit Listing</h2>

      <label>
        Make*:
        <input type="text" name="brand" value={car.brand} onChange={handleChange} required />
      </label>

      <label>
        Model*:
        <input type="text" name="model" value={car.model} onChange={handleChange} required />
      </label>

      <label>
        Registration Month*:
        <input
          type="text"
          name="registrationMonth"
          value={car.registrationMonth}
          onChange={(e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (parseInt(value) < 1) value = '01';
            if (parseInt(value) > 12) value = '12';
            value = value.padStart(2, '0');
            setCar((prev) => ({ ...prev, registrationMonth: value }));
          }}
          placeholder="MM"
          required
        />
      </label>

      <label>
        Registration Year*:
        <input
          type="text"
          name="registrationYear"
          value={car.registrationYear}
          onChange={(e) => {
            let value = e.target.value.replace(/\D/g, '');
            const currentYear = new Date().getFullYear();
            if (parseInt(value) > currentYear) value = currentYear.toString();
            value = value.slice(0, 4);
            setCar((prev) => ({ ...prev, registrationYear: value }));
          }}
          placeholder="YYYY"
          required
        />
      </label>

      <label>
        Power:
        <input
          type="number"
          name="power"
          value={car.power}
          onChange={handleChange}
        />
      </label>

      <label>
        Mileage*:
        <input
          type="number"
          name="mileage"
          value={car.mileage}
          onChange={handleChange}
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
        <button type="submit" className="create">Save</button>
        <button type="button" className="cancel" onClick={handleCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default EditListing;