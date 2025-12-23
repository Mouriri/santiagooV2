import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{ backgroundColor: 'var(--surface)', paddingTop: '64px', borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <div className="grid grid-4" style={{ marginBottom: '48px' }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '16px', color: 'var(--secondary)' }}>
                            Santia<span style={{ color: 'var(--primary)' }}>Goo</span>
                        </h3>
                        <p style={{ color: 'var(--text-light)', marginBottom: '16px' }}>
                            Your ultimate companion for the Camino de Santiago. Plan, connect, and explore with ease.
                        </p>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <Facebook size={20} color="var(--text-light)" />
                            <Twitter size={20} color="var(--text-light)" />
                            <Instagram size={20} color="var(--text-light)" />
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '20px' }}>Quick Links</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <Link href="/">Home</Link>
                            <Link href="/routes">Routes</Link>
                            <Link href="/chat">Live Chat</Link>
                            <Link href="/accommodation">Accommodation</Link>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '20px' }}>Legal</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <Link href="/privacy">Privacy Policy</Link>
                            <Link href="/terms">Terms of Use</Link>
                            <Link href="/cookies">Cookies</Link>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '20px' }}>Contact Us</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'var(--text-light)' }}>
                                <Mail size={18} />
                                <span>hola@santiago.com</span>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'var(--text-light)' }}>
                                <Phone size={18} />
                                <span>+34 900 123 456</span>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'var(--text-light)' }}>
                                <MapPin size={18} />
                                <span>Santiago de Compostela, Spain</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid var(--border)',
                    padding: '24px 0',
                    textAlign: 'center',
                    color: 'var(--text-light)',
                    fontSize: '0.9rem'
                }}>
                    © {new Date().getFullYear()} SantiaGoo. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
