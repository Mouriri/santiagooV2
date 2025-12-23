'use client';

import { useState } from 'react';
import { Heart, Coffee, ShieldCheck } from 'lucide-react';

export default function DonatePage() {
    const [amount, setAmount] = useState('10');

    return (
        <div className="container" style={{ padding: '80px 20px', minHeight: 'calc(100vh - var(--header-height))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

            <div style={{ maxWidth: '800px', width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center' }}>

                {/* Left: Content */}
                <div>
                    <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '24px' }}>Keep the Spirit Alive</h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '32px' }}>
                        SantiaGoo is an open community project. Your donation helps us maintain servers, update waypoints, and keep the platform ad-free for all pilgrims.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <div style={{ background: 'rgba(255,204,0,0.2)', padding: '12px', borderRadius: '50%', color: 'var(--primary-hover)' }}><Coffee size={24} /></div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Buy us a coffee</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Fuel our developers.</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <div style={{ background: 'rgba(0,85,164,0.1)', padding: '12px', borderRadius: '50%', color: 'var(--secondary)' }}><ShieldCheck size={24} /></div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Secure Payments</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Processed securely via Stripe.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Payment Card */}
                <div className="card" style={{ padding: '40px', background: '#fff', border: '1px solid var(--border)' }}>
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Choose Amount</h2>
                        <p style={{ color: 'var(--text-light)' }}>Every Step Counts</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                        {['5', '10', '20', '50'].map(val => (
                            <button
                                key={val}
                                onClick={() => setAmount(val)}
                                style={{
                                    padding: '16px',
                                    borderRadius: '12px',
                                    border: amount === val ? '2px solid var(--secondary)' : '1px solid var(--border)',
                                    background: amount === val ? 'rgba(0,85,164,0.05)' : '#fff',
                                    color: amount === val ? 'var(--secondary)' : 'var(--text)',
                                    fontWeight: 700,
                                    fontSize: '1.2rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {val}€
                            </button>
                        ))}
                    </div>

                    <div style={{ marginBottom: '32px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-light)' }}>Custom Amount (€)</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '1.2rem', fontWeight: 600, textAlign: 'center' }}
                        />
                    </div>

                    <button className="btn btn-primary" style={{ width: '100%', padding: '20px', fontSize: '1.2rem' }}>
                        Donate {amount}€
                    </button>

                    <p style={{ fontSize: '0.8rem', textAlign: 'center', marginTop: '16px', color: 'var(--text-light)' }}>
                        <Heart size={12} fill="red" color="red" style={{ display: 'inline', verticalAlign: 'middle' }} /> Thank you for your support!
                    </p>
                </div>

            </div>
        </div>
    );
}
