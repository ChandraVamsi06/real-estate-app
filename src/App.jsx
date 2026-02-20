import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import AdvancedSearch from './pages/AdvancedSearch';
import SavedSearches from './pages/SavedSearches';

function App() {
  return (
    <Router>
      <header style={{ 
        backgroundColor: '#fff', borderBottom: '1px solid #e2e8f0', 
        padding: '16px 32px', display: 'flex', justifyContent: 'space-between', 
        alignItems: 'center', zIndex: 10, boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{ fontSize: '22px', fontWeight: '700', color: '#2563eb', letterSpacing: '-0.5px' }}>
          RealEstate Pro
        </div>
        <nav style={{ display: 'flex', gap: '24px' }}>
          <NavLink to="/properties" style={({isActive}) => ({ color: isActive ? '#2563eb' : '#64748b', textDecoration: 'none', fontWeight: isActive ? '600' : '500' })}>Listings</NavLink>
          <NavLink to="/search" style={({isActive}) => ({ color: isActive ? '#2563eb' : '#64748b', textDecoration: 'none', fontWeight: isActive ? '600' : '500' })}>Advanced Search</NavLink>
          <NavLink to="/saved-searches" style={({isActive}) => ({ color: isActive ? '#2563eb' : '#64748b', textDecoration: 'none', fontWeight: isActive ? '600' : '500' })}>Saved</NavLink>
        </nav>
      </header>

      <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Routes>
          <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id" element={<PropertyDetail />} />
          <Route path="/search" element={<AdvancedSearch />} />
          <Route path="/saved-searches" element={<SavedSearches />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;