import { useParams, Link } from 'react-router-dom';
import mockProperties from '../data/mockProperties.json';
import MapComponent from '../components/MapComponent';

export default function PropertyDetail() {
  const { id } = useParams();
  const property = mockProperties.find(p => p.id === parseInt(id));

  if (!property) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Property not found</h2>
        <Link to="/properties" className="btn-primary" style={{ textDecoration: 'none' }}>Return to Listings</Link>
      </div>
    );
  }

  return (
    <div data-testid="property-detail-container" style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box', overflowY: 'auto' }}>
      
      {/* Back Navigation */}
      <div style={{ marginBottom: '24px' }}>
        <Link to="/properties" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '500', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          ← Back to Listings
        </Link>
      </div>

      {/* Hero Image Gallery (Showing the first image large) */}
      <div style={{ width: '100%', height: '400px', borderRadius: '16px', overflow: 'hidden', marginBottom: '32px', backgroundColor: '#e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        <img src={property.images[0]} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Two Column Layout for Details */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* Left Column: Property Info */}
        <div style={{ flex: '1 1 600px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div>
              <h1 data-testid="property-title" style={{ fontSize: '32px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
                {property.title}
              </h1>
              <p data-testid="property-full-address" style={{ color: '#64748b', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {property.address}, {property.city}, {property.state} {property.zipcode}
              </p>
            </div>
            <h2 data-testid="property-price" style={{ fontSize: '36px', fontWeight: '700', color: '#2563eb', margin: 0 }}>
              ${property.price.toLocaleString()}
            </h2>
          </div>

          {/* Key Features Bar */}
          <div style={{ display: 'flex', gap: '24px', padding: '20px 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', marginBottom: '24px' }}>
            <div style={{ textAlign: 'center' }}><strong style={{ fontSize: '20px', color: '#0f172a' }}>{property.bedrooms}</strong> <span style={{ color: '#64748b' }}>Beds</span></div>
            <div style={{ textAlign: 'center' }}><strong style={{ fontSize: '20px', color: '#0f172a' }}>{property.bathrooms}</strong> <span style={{ color: '#64748b' }}>Baths</span></div>
            <div style={{ textAlign: 'center' }}><strong style={{ fontSize: '20px', color: '#0f172a' }}>{property.sqft}</strong> <span style={{ color: '#64748b' }}>Sq Ft</span></div>
            <div style={{ textAlign: 'center' }}><strong style={{ fontSize: '20px', color: '#0f172a' }}>{property.propertyType}</strong> <span style={{ color: '#64748b' }}>Type</span></div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>About this home</h3>
            <p style={{ color: '#475569', lineHeight: '1.6', fontSize: '16px' }}>{property.description}</p>
          </div>

          {/* Amenities List */}
          <div data-testid="nearby-amenities" style={{ backgroundColor: '#f8fafc', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Nearby Amenities & Distances</h3>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' }}>
                <span style={{ fontWeight: '500' }}> Coffee Shop</span>
                <span data-testid="amenity-distance-coffee" style={{ color: '#64748b' }}>0.5 miles</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' }}>
                <span style={{ fontWeight: '500' }}> Grocery Store</span>
                <span data-testid="amenity-distance-grocery" style={{ color: '#64748b' }}>1.2 miles</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: '500' }}> Local School</span>
                <span data-testid="amenity-distance-school" style={{ color: '#64748b' }}>2.0 miles</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Map & Location */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
            <div style={{ padding: '16px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>Location</h3>
            </div>
            
            {/* Interactive Mapbox Map */}
            <div data-testid="property-map" style={{ height: '350px', position: 'relative' }}>
              {/* We pass an array with just this one property so it drops a single marker */}
              <MapComponent properties={[property]} />
            </div>

            <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
              <p data-testid="property-coordinates" style={{ margin: 0, color: '#64748b', fontSize: '13px', fontFamily: 'monospace', textAlign: 'center' }}>
                Coordinates: {property.latitude.toFixed(4)}, {property.longitude.toFixed(4)}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}