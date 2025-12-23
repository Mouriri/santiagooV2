'use client';

import { useState } from 'react';
import { Building, Home, Coffee, Star, MapPin } from 'lucide-react';

export default function AccommodationPage() {
    const [view, setView] = useState<'list' | 'register'>('list');
    const [filter, setFilter] = useState('All');

    const hotels = [
        { id: 1, name: 'Albergue Municipal', type: 'Albergue', price: '10€', rating: 4.5, image: '🏡', loc: 'Sarria' },
        { id: 2, name: 'Hotel Parador', type: 'Hotel', price: '120€', rating: 5.0, image: '🏨', loc: 'Santiago' },
        { id: 3, name: 'Casa Rural Maria', type: 'Hostal', price: '45€', rating: 4.8, image: '🌿', loc: 'Portomarín' },
        { id: 4, name: 'Albergue El Camino', type: 'Albergue', price: '12€', rating: 4.2, image: '🛏️', loc: 'Arzúa' },
    ];

    const filteredHotels = filter === 'All' ? hotels : hotels.filter(h => h.type === filter);

    return (
        <div className="container" style={{ padding: '32px 20px' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px', flexWrap: 'wrap', gap: '20px' }}>
                <div>
                    <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>Rest Your Head</h1>
                    <p style={{ color: 'var(--text-light)' }}>Find comfort after a long day of walking.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        className={`btn ${view === 'list' ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setView('list')}
                    >
                        Find Stays
                    </button>
                    <button
                        className={`btn ${view === 'register' ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setView('register')}
                    >
                        Partner with us
                    </button>
                </div>
            </div>

            {view === 'list' ? (
                <>
                    {/* Filters */}
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', overflowX: 'auto', paddingBottom: '8px' }}>
                        {['All', 'Albergue', 'Hotel', 'Hostal'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '24px',
                                    background: filter === f ? 'var(--secondary)' : 'var(--surface)',
                                    color: filter === f ? '#fff' : 'var(--text)',
                                    fontWeight: 600,
                                    border: '1px solid var(--border)'
                                }}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-3">
                        {filteredHotels.map(h => (
                            <div key={h.id} className="card" style={{ padding: '0', overflow: 'hidden' }}>
                                <div style={{ height: '200px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem' }}>
                                    {h.image}
                                </div>
                                <div style={{ padding: '24px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>{h.type}</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', fontWeight: 600 }}>
                                            <Star size={14} fill="orange" color="orange" /> {h.rating}
                                        </div>
                                    </div>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{h.name}</h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '16px' }}>
                                        <MapPin size={16} /> {h.loc}
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                                        <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>{h.price}<span style={{ fontSize: '0.8rem', fontWeight: 400 }}> / night</span></span>
                                        <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Book</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                /* Register Form */
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="card">
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', textAlign: 'center' }}>Register Your Property</h2>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Property Name</label>
                                <input type="text" placeholder="e.g. Albergue La Estrella" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Type</label>
                                    <select style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: '#fff' }}>
                                        <option>Albergue</option>
                                        <option>Hotel</option>
                                        <option>Hostal</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Price Range</label>
                                    <input type="text" placeholder="e.g. 10-15€" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }} />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Location (City/Town)</label>
                                <input type="text" placeholder="e.g. Sarria" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Description</label>
                                <textarea rows={4} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}></textarea>
                            </div>
                            <button className="btn btn-primary" style={{ marginTop: '16px' }} width="100%">Create Listing</button>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}
