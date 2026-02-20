import { useState, useEffect } from 'react';
import mockProperties from '../data/mockProperties.json';
import PropertyCard from '../components/PropertyCard';
import MapComponent from '../components/MapComponent';

export default function Properties() {
  const [properties, setProperties] = useState(mockProperties);

  useEffect(() => {
    // Check if we have active filters applied from the Search page
    const filters = JSON.parse(localStorage.getItem('activeFilters') || '{}');
    let filteredList = [...mockProperties];

    if (filters.searchQuery) {
      filteredList = filteredList.filter(p => 
        p.city.toLowerCase().includes(filters.searchQuery.toLowerCase()) || 
        p.state.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );
    }
    if (filters.minPrice) {
      filteredList = filteredList.filter(p => p.price >= parseInt(filters.minPrice));
    }
    if (filters.maxPrice) {
      filteredList = filteredList.filter(p => p.price <= parseInt(filters.maxPrice));
    }
    if (filters.bedrooms) {
      filteredList = filteredList.filter(p => p.bedrooms >= parseInt(filters.bedrooms));
    }

    setProperties(filteredList);
  }, []);

  return (
    <div data-testid="properties-container" style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      
      {/* Left Side: Property List */}
      <div 
        data-testid="property-list" 
        style={{ 
          width: '500px', 
          overflowY: 'auto', 
          padding: '24px', 
          backgroundColor: '#f8fafc',
          borderRight: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a' }}>Homes for Sale</h1>
            <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Showing {properties.length} results</p>
          </div>
          <button data-testid="view-toggle" className="btn-outline">
            Map View
          </button>
        </div>

        <div>
          {properties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>

      {/* Right Side: Map Container */}
      <div 
        data-testid="map-container" 
        style={{ flex: 1, position: 'relative', backgroundColor: '#e2e8f0' }}
      >
        <MapComponent properties={properties} />
      </div>

    </div>
  );
}