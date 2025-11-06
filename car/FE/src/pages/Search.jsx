
import React, { useState, useEffect } from 'react';
import ListingCard from '../components/ListingCard';
import { filterCars } from '../utils/filterCars';
import './Search.css';


function Search() {
  const [allCars, setAllCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    minYear: '',
    maxYear: '',
    minPower: '',
    maxPower: '',
    minPrice: '',
    maxPrice: '',
    minMileage: '',
    maxMileage: '',
  });

  useEffect(() => {
    fetch('http://localhost:3000/api/cars')
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((car) => ({
          id: car._id,
          brand: car.brand,
          model: car.model,
          year: car.year,
          power: car.power,
          mileage: car.mileage,
          price: car.price,
          color: car.color,
        }));
        setAllCars(mapped);
        setFilteredCars(mapped);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilter = () => {
    const results = filterCars(allCars, filters);
    setFilteredCars(results);
  };

  const clearFilters = () => {
    const reset = {
      make: '',
      model: '',
      minYear: '',
      maxYear: '',
      minPower: '',
      maxPower: '',
      minPrice: '',
      maxPrice: '',
      minMileage: '',
      maxMileage: '',
    };
    setFilters(reset);
    setFilteredCars(allCars);
  };

  return (
    <div className="search-container">
  <h1 className="search-title">Search Listings</h1>

  <fieldset className="search-filters">
    <legend>Filters</legend>

    <div className="filter-grid">
      <input name="make" placeholder="Make" value={filters.make} onChange={handleChange} />
      <input name="model" placeholder="Model" value={filters.model} onChange={handleChange} />
      <input name="minYear" placeholder="Min Year" type="number" value={filters.minYear} onChange={handleChange} />
      <input name="maxYear" placeholder="Max Year" type="number" value={filters.maxYear} onChange={handleChange} />
      <input name="minPower" placeholder="Min Power" type="number" value={filters.minPower} onChange={handleChange} />
      <input name="maxPower" placeholder="Max Power" type="number" value={filters.maxPower} onChange={handleChange} />
      <input name="minPrice" placeholder="Min Price" type="number" value={filters.minPrice} onChange={handleChange} />
      <input name="maxPrice" placeholder="Max Price" type="number" value={filters.maxPrice} onChange={handleChange} />
      <input name="minMileage" placeholder="Min Mileage" type="number" value={filters.minMileage} onChange={handleChange} />
      <input name="maxMileage" placeholder="Max Mileage" type="number" value={filters.maxMileage} onChange={handleChange} />
    </div>
  </fieldset>

  <div className="search-buttons">
    <button onClick={handleFilter}>Apply Filters</button>
    <button onClick={clearFilters}>Clear</button>
  </div>

  <div className="card-container" style={{ marginTop: '2rem' }}>
    {filteredCars.length === 0 ? (
      <p>No results found.</p>
    ) : (
      filteredCars.map((car) => (
        <ListingCard
          key={car.id}
          id={car.id}
          title={`${car.brand} ${car.model}`}
          isFavorite={false}
          onToggleFavorite={() => {}}
          fullData={car}
        />
      ))
    )}
  </div>
</div>

  );
}

export default Search;
