'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { ChevronRight, ArrowRight } from 'lucide-react';

const MapUI = dynamic(() => import('@/components/MapUI'), {
    ssr: false,
    loading: () => <div style={{ height: '100%', width: '100%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading Map...</div>
});

const routesData = [
    {
        id: 1,
        name: 'Camino Francés',
        start: 'Saint-Jean-Pied-de-Port',
        distance: '780 km',
        difficulty: 'Medium',
        coords: [43.1637, -1.2358] as [number, number], // St Jean
        desc: 'The most popular and traditional route.'
    },
    {
        id: 2,
        name: 'Camino Portugués',
        start: 'Lisbon / Porto',
        distance: '610 km',
        difficulty: 'Easy',
        coords: [41.1579, -8.6291] as [number, number], // Porto
        desc: 'A beautiful coastal and central route from Portugal.'
    },
    {
        id: 3,
        name: 'Camino del Norte',
        start: 'Irún',
        distance: '865 km',
        difficulty: 'Hard',
        coords: [43.3390, -1.7896] as [number, number], // Irun
        desc: 'The scenic coastal route along Northern Spain.'
    },
    {
        id: 4,
        name: 'Camino Primitivo',
        start: 'Oviedo',
        distance: '321 km',
        difficulty: 'Hard',
        coords: [43.3619, -5.8494] as [number, number], // Oviedo
        desc: 'The original pilgrimage route, very mountainous.'
    },
];

export default function RoutesPage() {
    const [selectedRoute, setSelectedRoute] = useState(routesData[0]);

    return (
        <div className="container" style={{ padding: '32px 20px', height: 'calc(100vh - var(--header-height))', display: 'flex', flexDirection: 'column' }}>
            <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '32px' }}>Explore the Caminos</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px', flex: 1, height: '100%' }}>

                {/* Sidebar List */}
                <div style={{ overflowY: 'auto', paddingRight: '16px' }}>
                    {routesData.map(route => (
                        <div
                            key={route.id}
                            onClick={() => setSelectedRoute(route)}
                            style={{
                                padding: '24px',
                                marginBottom: '16px',
                                background: selectedRoute.id === route.id ? 'var(--primary)' : 'var(--surface)',
                                color: selectedRoute.id === route.id ? '#000' : 'var(--text)',
                                borderRadius: 'var(--radius)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                border: '1px solid transparent',
                                borderColor: selectedRoute.id === route.id ? 'transparent' : 'var(--border)',
                                transform: selectedRoute.id === route.id ? 'scale(1.02)' : 'scale(1)'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{route.name}</h3>
                                {selectedRoute.id === route.id && <ChevronRight size={20} />}
                            </div>
                            <p style={{ fontSize: '0.9rem', marginBottom: '12px', opacity: 0.9 }}>{route.desc}</p>
                            <div style={{ display: 'flex', gap: '12px', fontSize: '0.85rem', fontWeight: 600, opacity: 0.8 }}>
                                <span>📍 {route.distance}</span>
                                <span>⚡ {route.difficulty}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Map Area */}
                <div style={{ position: 'relative', height: '100%', minHeight: '400px', borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                    <MapUI
                        center={selectedRoute.coords}
                        zoom={8}
                        markers={routesData.map(r => ({ position: r.coords, title: r.name }))}
                    />

                    <div style={{
                        position: 'absolute',
                        bottom: '24px',
                        left: '24px',
                        right: '24px',
                        padding: '24px',
                        background: 'rgba(255,255,255,0.9)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: 'var(--radius)',
                        zIndex: 1000,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary)' }}>{selectedRoute.name}</h3>
                            <p>Starting Point: <strong>{selectedRoute.start}</strong></p>
                        </div>
                        <button className="btn btn-secondary">
                            See Stages <ArrowRight size={18} />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
