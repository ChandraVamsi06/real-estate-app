import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import mockProperties from '../data/mockProperties.json';

export default function AdvancedSearch() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [radius, setRadius] = useState(10);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [resultsCount, setResultsCount] = useState(mockProperties.length);

  // Load existing filters if we just loaded a saved search
  useEffect(() => {
    const active = JSON.parse(localStorage.getItem('activeFilters') || '{}');
    if (active.searchQuery) setSearchQuery(active.searchQuery);
    if (active.radius) setRadius(active.radius);
    if (active.minPrice) setMinPrice(active.minPrice);
    if (active.maxPrice) setMaxPrice(active.maxPrice);
    if (active.bedrooms) setBedrooms(active.bedrooms);
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 2) {
      setSuggestions([
        { id: 'sf', place_name: 'San Francisco', center: [-122.4194, 37.7749] },
        { id: 'la', place_name: 'Los Angeles', center: [-118.2437, 34.0522] },
        { id: 'ny', place_name: 'New York', center: [-74.0060, 40.7128] }
      ].filter(s => s.place_name.toLowerCase().includes(query.toLowerCase())));
    } else {
      setSuggestions([]);
    }
  };

  const getCurrentFilters = () => ({ searchQuery, radius, minPrice, maxPrice, bedrooms });

  const handleApplyFilters = () => {
    localStorage.setItem('activeFilters', JSON.stringify(getCurrentFilters()));
    navigate('/properties');
  };

  const handleSaveSearch = () => {
    const existing = JSON.parse(localStorage.getItem('savedSearches') || '[]');
    const newSearch = {
      id: Date.now(),
      name: `${searchQuery || 'Any Location'} - ${bedrooms ? bedrooms + '+ Beds' : 'Any Beds'}`,
      filters: getCurrentFilters()
    };
    localStorage.setItem('savedSearches', JSON.stringify([...existing, newSearch]));
    alert('Search saved successfully!');
  };

  return (
    <div style={{ padding: '32px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '24px' }}>Advanced Search</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
        
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Location</label>
          <input 
            type="text" data-testid="location-autocomplete" 
            placeholder="City or neighborhood..." value={searchQuery} onChange={handleSearchChange}
          />
          {suggestions.length > 0 && (
            <ul style={{ position: 'absolute', zIndex: 10, width: '100%', backgroundColor: '#fff', border: '1px solid #ccc', listStyle: 'none', padding: 0, margin: 0, borderRadius: '6px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              {suggestions.map((s, index) => (
                <li key={s.id} data-testid={`autocomplete-suggestion-${index}`} onClick={() => { setSearchQuery(s.place_name); setSuggestions([]); }} style={{ padding: '12px', cursor: 'pointer', borderBottom: '1px solid #eee' }}>
                  {s.place_name}
                </li>
              ))}
            </ul>
          )}
        </div>
        
        <label style={{ fontWeight: '500' }}>
          Search Radius: {radius} miles
          <input type="range" data-testid="search-radius-slider" min="1" max="50" value={radius} onChange={(e) => setRadius(e.target.value)} style={{ marginTop: '8px' }} />
        </label>
        
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Min Price</label>
            <input type="number" data-testid="price-min-input" placeholder="$0" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Max Price</label>
            <input type="number" data-testid="price-max-input" placeholder="Any" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
          </div>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Bedrooms</label>
          <select data-testid="bedrooms-select" value={bedrooms} onChange={e => setBedrooms(e.target.value)}>
            <option value="">Any Bedrooms</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>
        
        <button data-testid="draw-boundary-button" className="btn-outline" style={{ marginTop: '8px' }}>Draw Boundary on Map</button>
        
        <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
          <button data-testid="apply-filters-button" onClick={handleApplyFilters} className="btn-primary" style={{ flex: 2, padding: '12px' }}>Apply Filters</button>
          <button data-testid="save-search-button" onClick={handleSaveSearch} className="btn-outline" style={{ flex: 1, padding: '12px' }}>Save Search</button>
        </div>
        
        <p data-testid="results-count" style={{ textAlign: 'center', color: '#64748b' }}>Results available: {resultsCount}</p>
      </div>
    </div>
  );
}