'use client';

import { useState } from 'react';
import { Send, MapPin, User, MoreVertical, Eye, EyeOff } from 'lucide-react';

export default function ChatPage() {
    const [locationEnabled, setLocationEnabled] = useState(false);
    const [privacyMode, setPrivacyMode] = useState(false);
    const [activeChat, setActiveChat] = useState<number | null>(null);

    const nearbyPilgrims = [
        { id: 1, name: 'Maria Garcia', distance: '0.2 km', status: 'Walking', avatar: 'M' },
        { id: 2, name: 'John Smith', distance: '1.5 km', status: 'Resting', avatar: 'J' },
        { id: 3, name: 'Pierre Dubois', distance: '3.0 km', status: 'At Albergue', avatar: 'P' },
        { id: 4, name: 'Ana Silva', distance: '4.2 km', status: 'Walking', avatar: 'A' },
    ];

    const messages = [
        { id: 1, sender: 'Maria Garcia', text: 'Hola! Are you near Portomarín?', time: '10:30', isMe: false },
        { id: 2, sender: 'Me', text: 'Yes, just arriving! Where are you?', time: '10:32', isMe: true },
        { id: 3, sender: 'Maria Garcia', text: 'I am at the main square, grabbing a coffee.', time: '10:33', isMe: false },
    ];

    if (!locationEnabled) {
        return (
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', textAlign: 'center' }}>
                <div style={{ padding: '48px', background: 'var(--surface)', borderRadius: '24px', maxWidth: '500px' }}>
                    <MapPin size={64} color="var(--primary)" style={{ marginBottom: '24px' }} />
                    <h1 style={{ marginBottom: '16px' }}>Enable Location to Connect</h1>
                    <p style={{ color: 'var(--text-light)', marginBottom: '32px' }}>
                        To see pilgrims within 5km of you, we need access to your location.
                        You can hide your location at any time.
                    </p>
                    <button
                        className="btn btn-primary"
                        onClick={() => setLocationEnabled(true)}
                    >
                        Enable GPS & Find Pilgrims
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '20px', height: 'calc(100vh - var(--header-height))' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px', height: '100%', background: 'var(--surface)', borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--border)' }}>

                {/* Sidebar */}
                <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', background: '#fff' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Nearby (5km)</h2>
                            <button
                                onClick={() => setPrivacyMode(!privacyMode)}
                                title={privacyMode ? "Location Hidden" : "Location Visible"}
                                style={{ color: privacyMode ? 'red' : 'green' }}
                            >
                                {privacyMode ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <input
                            type="text"
                            placeholder="Search pilgrims..."
                            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)' }}
                        />
                    </div>

                    <div style={{ overflowY: 'auto', flex: 1 }}>
                        {nearbyPilgrims.map(p => (
                            <div
                                key={p.id}
                                onClick={() => setActiveChat(p.id)}
                                style={{
                                    padding: '16px 20px',
                                    borderBottom: '1px solid var(--border)',
                                    cursor: 'pointer',
                                    background: activeChat === p.id ? 'var(--background)' : 'transparent'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--secondary)', borderRadius: '50%', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                        {p.avatar}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{p.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>{p.distance} • {p.status}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div style={{ display: 'flex', flexDirection: 'column', background: '#fff' }}>
                    {activeChat ? (
                        <>
                            {/* Chat Header */}
                            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '50%', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                        {nearbyPilgrims.find(p => p.id === activeChat)?.avatar}
                                    </div>
                                    <h3 style={{ fontWeight: 700 }}>{nearbyPilgrims.find(p => p.id === activeChat)?.name}</h3>
                                </div>
                                <MoreVertical size={20} color="var(--text-light)" />
                            </div>

                            {/* Messages */}
                            <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--surface)' }}>
                                {messages.map(m => (
                                    <div
                                        key={m.id}
                                        style={{
                                            alignSelf: m.isMe ? 'flex-end' : 'flex-start',
                                            maxWidth: '70%',
                                            background: m.isMe ? 'var(--secondary)' : '#fff',
                                            color: m.isMe ? '#fff' : 'var(--text)',
                                            padding: '12px 16px',
                                            borderRadius: '16px',
                                            borderBottomRightRadius: m.isMe ? '4px' : '16px',
                                            borderBottomLeftRadius: m.isMe ? '16px' : '4px',
                                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                                        }}
                                    >
                                        <p>{m.text}</p>
                                        <span style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: '4px', display: 'block', textAlign: 'right' }}>{m.time}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Input */}
                            <div style={{ padding: '20px', borderTop: '1px solid var(--border)' }}>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <input
                                        type="text"
                                        placeholder="Type a message..."
                                        style={{ flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid var(--border)' }}
                                    />
                                    <button className="btn btn-primary" style={{ padding: '12px' }}>
                                        <Send size={20} />
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: 'var(--text-light)' }}>
                            <MessageCircle size={64} style={{ marginBottom: '16px', opacity: 0.2 }} />
                            <p>Select a pilgrim to start chatting</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

import { MessageCircle } from 'lucide-react'; 
