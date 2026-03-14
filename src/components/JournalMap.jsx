import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./JournalMap.css";

const JournalMap = () => {
  const center = [40.743, -74.032];

  return (
    <div className="journal-map-page">
      <div className="map-wrapper">
        <MapContainer 
          center={center} 
          zoom={13} 
          className="leaflet-container"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />
          <Marker position={center}>
            <Popup>
              <h3>My First Journal Entry</h3>
              <p>Today I visited here!</p>
            </Popup>
            
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default JournalMap;