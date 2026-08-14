import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Phone, ShieldCheck, Droplet, Building2, User, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

// Custom Map Pins icons
const createCustomIcon = (colorHex, emoji) => {
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `<div style="background-color: ${colorHex}; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 16px; font-weight: bold; border: 3px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">${emoji}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -34]
  });
};

const donorIcon = createCustomIcon('#059669', '🩸');
const hospitalIcon = createCustomIcon('#2563eb', '🏥');
const bankIcon = createCustomIcon('#e11d48', '🏦');

export const LiveMapView = () => {
  const { donors, bloodBanks, hospitals, showToast } = useApp();

  const [mapCenter, setMapCenter] = useState([25.611, 85.144]); // Patna default
  const [selectedCity, setSelectedCity] = useState('Patna');

  const cityCoordinates = {
    Patna: [25.611, 85.144],
    Delhi: [28.6139, 77.2090],
    Kolkata: [22.5726, 88.3639],
    Mumbai: [19.0760, 72.8777],
    Bengaluru: [12.9716, 77.5946]
  };

  const handleCityChange = (cityName) => {
    setSelectedCity(cityName);
    if (cityCoordinates[cityName]) {
      setMapCenter(cityCoordinates[cityName]);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-7 h-7 text-rose-600" />
            <span>Live Donor & Hospital Map</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time geospatial locations of verified donors, hospitals, and blood banks.
          </p>
        </div>

        {/* City Filter Controls */}
        <div className="flex items-center gap-2 overflow-x-auto py-1">
          {Object.keys(cityCoordinates).map(cityName => (
            <button
              key={cityName}
              onClick={() => handleCityChange(cityName)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                selectedCity === cityName
                  ? 'bg-rose-600 text-white shadow-rose-600/30'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {cityName}
            </button>
          ))}
        </div>
      </div>

      {/* Map Legend Bar */}
      <div className="bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-semibold">
            <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block"></span>
            <span>Available Donors (Green)</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold">
            <span className="w-3 h-3 rounded-full bg-rose-600 inline-block"></span>
            <span>Blood Banks (Red)</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold">
            <span className="w-3 h-3 rounded-full bg-blue-600 inline-block"></span>
            <span>Hospitals & ICU (Blue)</span>
          </div>
        </div>

        <span className="text-[11px] text-slate-400 font-mono">GPS Precision: Active</span>
      </div>

      {/* Map Container Wrapper */}
      <div className="h-[520px] rounded-3xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-xl relative z-10">
        <MapContainer
          key={`${mapCenter[0]}-${mapCenter[1]}`}
          center={mapCenter}
          zoom={12}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Render Donors */}
          {donors.map(donor => (
            <Marker
              key={donor.id}
              position={[donor.location.lat, donor.location.lng]}
              icon={donorIcon}
            >
              <Popup>
                <div className="p-1 space-y-1 text-slate-900">
                  <div className="flex items-center gap-2">
                    <span className="bg-rose-600 text-white font-extrabold text-xs px-2 py-0.5 rounded">
                      {donor.bloodGroup}
                    </span>
                    <strong className="text-sm">{donor.name}</strong>
                  </div>
                  <p className="text-xs text-slate-600">Location: {donor.address}</p>
                  <p className="text-xs text-slate-600">Status: <strong className="text-emerald-600">{donor.availability}</strong></p>
                  <a
                    href={`tel:${donor.phone}`}
                    className="block text-center bg-rose-600 text-white text-xs font-bold py-1.5 rounded-lg mt-2"
                  >
                    Call {donor.phone}
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Render Blood Banks */}
          {bloodBanks.map(bank => (
            <Marker
              key={bank.id}
              position={[bank.location.lat, bank.location.lng]}
              icon={bankIcon}
            >
              <Popup>
                <div className="p-1 space-y-1 text-slate-900">
                  <strong className="text-sm text-red-600">{bank.name}</strong>
                  <p className="text-xs text-slate-600">{bank.address}</p>
                  <p className="text-xs text-slate-600 font-bold mt-1">Stock Available:</p>
                  <div className="flex flex-wrap gap-1 text-[10px]">
                    {bank.inventory.map((item, idx) => (
                      <span key={idx} className="bg-slate-100 px-1.5 py-0.5 rounded border">
                        {item.bloodGroup}: {item.units}u
                      </span>
                    ))}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Render Hospitals */}
          {hospitals.map(hosp => (
            <Marker
              key={hosp.id}
              position={[hosp.location.lat, hosp.location.lng]}
              icon={hospitalIcon}
            >
              <Popup>
                <div className="p-1 space-y-1 text-slate-900">
                  <strong className="text-sm text-blue-600">{hosp.name}</strong>
                  <p className="text-xs text-slate-600">{hosp.address}</p>
                  <p className="text-xs text-slate-600">ICU Beds: <strong>{hosp.icubeds} Available</strong></p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};
