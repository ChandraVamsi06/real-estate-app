import { Link } from 'react-router-dom';

export default function PropertyCard({ property }) {
  return (
    <div 
      style={{ 
        backgroundColor: '#fff', borderRadius: '12px', overflow: 'hidden', 
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
        marginBottom: '20px', border: '1px solid #e2e8f0',
      }}
      data-testid={`property-card-${property.id}`}
      data-latitude={property.latitude}
      data-longitude={property.longitude}
    >
      {/* Card Image Banner */}
      <div style={{ width: '100%', height: '220px', backgroundColor: '#e2e8f0' }}>
        <img 
          src={property.images[0]} 
          alt={property.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      {/* Card Details */}
      <div style={{ padding: '20px' }}>
        <h2 data-testid={`property-price-${property.id}`} style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
          ${property.price.toLocaleString()}
        </h2>
        
        <div style={{ display: 'flex', gap: '16px', color: '#475569', fontSize: '14px', marginBottom: '12px', fontWeight: '500' }}>
          <span>{property.bedrooms} Beds</span>
          <span>{property.bathrooms} Baths</span>
          <span>{property.sqft} sqft</span>
        </div>

        <h3 data-testid={`property-title-${property.id}`} style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px', color: '#1e293b' }}>
          {property.title}
        </h3>
        
        <p data-testid={`property-address-${property.id}`} style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
          {property.address}, {property.city}, {property.state}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button data-testid={`save-property-${property.id}`} className="btn-outline">
            Save 
          </button>
          <Link to={`/property/${property.id}`} className="btn-primary" style={{ padding: '10px 16px', borderRadius: '6px', textDecoration: 'none', fontWeight: '500', display: 'inline-block' }}>
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}