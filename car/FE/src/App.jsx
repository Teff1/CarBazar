import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Listings from './pages/Listings';
import AddListing from './pages/AddListing';
import Search from './pages/Search';
import FilteredListings from './pages/FilteredListings';
import Favorites from './pages/Favorites';
import { FavoritesProvider } from './FavoritesContext';
import { ListingsProvider } from './ListingsContext';
import ListingDetail from './pages/ListingDetail';
import { SearchProvider } from './SearchContext';
import EditListing from './pages/EditListing';



function App() {
  return (
    <FavoritesProvider>
      <ListingsProvider>
        <SearchProvider>
        <Router>
        <nav className="navbar">
  <div className="nav-left">
    <Link to="/">All Listings</Link>
    <Link to="/search">Search</Link>
    <Link to="/favorites">Favorites</Link>
  </div>
  <div className="nav-right">
    <Link to="/add" className="add-button">+ Add Listing</Link>
  </div>
</nav>

        <Routes>
          <Route path="/" element={<Listings />} />
          <Route path="/search" element={<Search />} />
          <Route path="/filtered" element={<FilteredListings />} />
          <Route path="/add" element={<AddListing />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/edit/:id" element={<EditListing />} />
        </Routes>
      </Router>
      </SearchProvider>
      </ListingsProvider>
    </FavoritesProvider>
  );
}

export default App;
