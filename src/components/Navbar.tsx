'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Globe, Map, MessageCircle, Home, Heart } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: 'Routes', href: '/routes', icon: Map },
        { name: 'Live Chat', href: '/chat', icon: MessageCircle },
        { name: 'Accommodation', href: '/accommodation', icon: Home },
        { name: 'Donate', href: '/donate', icon: Heart },
    ];

    const languages = ['ES', 'EN', 'FR', 'PT', 'DE'];

    return (
        <nav className="navbar" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: 'var(--header-height)',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--border)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                {/* Logo */}
                <Link href="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--secondary)' }}>
                    <span style={{ fontSize: '2rem' }}>🐚</span>
                    Santia<span style={{ color: 'var(--primary)' }}>Goo</span>
                </Link>

                {/* Desktop Nav */}
                <div className="desktop-nav" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <div className="nav-links" style={{ display: 'flex', gap: '24px' }}>
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        color: isActive ? 'var(--primary-hover)' : 'var(--text)',
                                        fontWeight: isActive ? 600 : 500,
                                        transition: 'color 0.2s'
                                    }}
                                >
                                    <Icon size={18} />
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="lang-switcher" style={{ display: 'flex', gap: '8px', paddingLeft: '24px', borderLeft: '1px solid var(--border)' }}>
                        <Globe size={20} color="var(--text-light)" />
                        <select style={{ border: 'none', background: 'transparent', color: 'var(--text)', fontWeight: 500, cursor: 'pointer' }}>
                            {languages.map((lang) => (
                                <option key={lang} value={lang}>{lang}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ display: 'none' }}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>

            {/* Mobile Menu Overlay could go here */}
        </nav>
    );
}
