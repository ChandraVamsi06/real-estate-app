import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SavedSearches() {
  const navigate = useNavigate();
  const [savedSearches, setSavedSearches] = useState([]);

  useEffect(() => {
    // Read saved searches from local storage when the page loads
    const saved = JSON.parse(localStorage.getItem('savedSearches') || '[]');
    setSavedSearches(saved);
  }, []);

  const handleLoadSearch = (search) => {
    // Set the active filters to the saved ones, then redirect to properties
    localStorage.setItem('activeFilters', JSON.stringify(search.filters));
    navigate('/properties');
  };

  const handleDeleteSearch = (id) => {
    const updated = savedSearches.filter(s => s.id !== id);
    setSavedSearches(updated);
    localStorage.setItem('savedSearches', JSON.stringify(updated));
  };

  return (
    <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      <h1 style={{ marginBottom: '24px' }}>Saved Searches</h1>
      
      {savedSearches.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <p data-testid="no-saved-searches" style={{ color: '#64748b', fontSize: '18px' }}>You have no saved searches.</p>
        </div>
      ) : (
        <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {savedSearches.map(search => (
            <li key={search.id} data-testid={`saved-search-${search.id}`} style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <div>
                <strong style={{ fontSize: '18px', display: 'block', marginBottom: '8px' }}>{search.name}</strong>
                <span style={{ color: '#64748b', fontSize: '14px' }}>
                  Radius: {search.filters.radius}mi | Min Price: {search.filters.minPrice ? '$'+search.filters.minPrice : 'Any'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button data-testid={`load-search-${search.id}`} onClick={() => handleLoadSearch(search)} className="btn-primary">Load Search</button>
                <button data-testid={`delete-search-${search.id}`} onClick={() => handleDeleteSearch(search.id)} className="btn-outline" style={{ color: '#ef4444', borderColor: '#fca5a5' }}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}