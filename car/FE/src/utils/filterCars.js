
// utils/filterCars.js

export function filterCars(cars, filters) {
  return cars.filter((car) => {
    const {
      make,
      model,
      minYear,
      maxYear,
      minPower,
      maxPower,
      minPrice,
      maxPrice,
      minMileage,
      maxMileage,
    } = filters;

    if (make && !car.brand.toLowerCase().includes(make.toLowerCase())) return false;
    if (model && !car.model.toLowerCase().includes(model.toLowerCase())) return false;

    if (minYear && car.year < parseInt(minYear)) return false;
    if (maxYear && car.year > parseInt(maxYear)) return false;

    if (minPower && car.power < parseInt(minPower)) return false;
    if (maxPower && car.power > parseInt(maxPower)) return false;

    if (minPrice && car.price < parseInt(minPrice)) return false;
    if (maxPrice && car.price > parseInt(maxPrice)) return false;

    if (minMileage && car.mileage < parseInt(minMileage)) return false;
    if (maxMileage && car.mileage > parseInt(maxMileage)) return false;

    return true;
  });
}
