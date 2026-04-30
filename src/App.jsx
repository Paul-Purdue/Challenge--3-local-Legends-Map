import React, { useState, useEffect } from 'react';
import { Compass, Ghost, Info, X } from 'lucide-react';
import LegendMap from './components/Map';
import { cities, curatedLegends } from './data/legends';
import './App.css';

function App() {
  const [activeCity, setActiveCity] = useState(cities[0]);
  const [markers, setMarkers] = useState([]);
  const [selectedLegend, setSelectedLegend] = useState(null);

  useEffect(() => {
    // Filter legends for the active city
    const cityLegends = curatedLegends.filter(l => l.cityId === activeCity.id);
    setMarkers(cityLegends);
    setSelectedLegend(null); // Close overlay when changing city
  }, [activeCity]);

  const handleMarkerClick = (marker) => {
    setSelectedLegend(marker);
  };

  return (
    <div className="app-container">
      {/* Header / Brand */}
      <header className="app-header glass">
        <div className="brand">
          <Ghost className="icon-gold" size={24} />
          <h1>Local Legends</h1>
        </div>
        <nav className="category-filters">
          {cities.map(city => (
            <button 
              key={city.id}
              className={`filter-btn ${activeCity.id === city.id ? 'active' : ''}`}
              onClick={() => setActiveCity(city)}
            >
              {city.name}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Map */}
      <main className="map-wrapper">
        <LegendMap 
          markers={markers} 
          activeCity={activeCity}
          onMarkerClick={handleMarkerClick}
        />
      </main>

      {/* Legend Overlay */}
      {selectedLegend && (
        <aside className="legend-overlay glass slide-in">
          <button className="close-btn" onClick={() => setSelectedLegend(null)}>
            <X size={20} />
          </button>
          
          <div className="legend-content">
            {selectedLegend.thumbnail && (
              <img src={selectedLegend.thumbnail} alt={selectedLegend.name} className="legend-img" />
            )}
            <h2>{selectedLegend.name}</h2>
            <p className="legend-text">{selectedLegend.legend}</p>
            
            <div className="legend-footer">
              <span className="source-tag">Source: {selectedLegend.source || 'Local Archives'}</span>
              {selectedLegend.wikiUrl && (
                <a href={selectedLegend.wikiUrl} target="_blank" rel="noreferrer" className="wiki-link">
                  <Info size={14} /> Historical Context
                </a>
              )}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}

export default App;
