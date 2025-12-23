'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Next.js/Leaflet
const iconUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png';
const iconRetinaUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png';
const shadowUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
    iconRetinaUrl,
    iconUrl,
    shadowUrl,
});

const defaultCenter = [42.8782, -8.5448]; // Santiago de Compostela

interface MapUIProps {
    markers?: Array<{ position: [number, number], title: string }>;
    center?: [number, number];
    zoom?: number;
}

export default function MapUI({ markers = [], center = defaultCenter as [number, number], zoom = 7 }: MapUIProps) {
    return (
        <div style={{ height: '100%', width: '100%', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {markers.map((marker, idx) => (
                    <Marker key={idx} position={marker.position}>
                        <Popup>{marker.title}</Popup>
                    </Marker>
                ))}
                {/* Always mark Santiago */}
                <Marker position={[42.8782, -8.5448]}>
                    <Popup>Santiago de Compostela</Popup>
                </Marker>
            </MapContainer>
        </div>
    );
}
