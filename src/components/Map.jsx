import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const createLegendIcon = (color = '#6a4c93') => L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 0 10px ${color};"></div>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

// Component to handle flying to the new city when it changes
const MapController = ({ activeCity }) => {
  const map = useMap();
  
  useEffect(() => {
    if (activeCity) {
      map.flyTo([activeCity.lat, activeCity.lng], activeCity.zoom, {
        duration: 1.5,
        easeLinearity: 0.25
      });
      
      // Restrict user panning to the defined "ring" around the city
      if (activeCity.bounds) {
        map.setMaxBounds(activeCity.bounds);
      }
    }
  }, [activeCity, map]);

  return null;
};

const LegendMap = ({ markers, activeCity, onMarkerClick }) => {
  return (
    <MapContainer 
      center={[activeCity.lat, activeCity.lng]} 
      zoom={activeCity.zoom} 
      scrollWheelZoom={true} // Re-enabled as requested
      dragging={true} // Re-enabled as requested
      minZoom={11} // Prevent zooming out too far
      maxBoundsViscosity={1.0} // Creates a hard bounce effect at the edge of the ring
      zoomControl={false}
      doubleClickZoom={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <MapController activeCity={activeCity} />
      {markers.map(marker => (
        <Marker 
          key={marker.id} 
          position={[marker.lat, marker.lng]}
          icon={createLegendIcon()}
          eventHandlers={{
            click: () => onMarkerClick(marker)
          }}
        />
      ))}
    </MapContainer>
  );
};

export default LegendMap;
