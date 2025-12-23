'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Map, Users, BedDouble, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        height: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, rgba(0,85,164,0.95) 0%, rgba(255,204,0,0.8) 100%)',
        color: '#fff',
        textAlign: 'center',
        overflow: 'hidden'
      }}>
        {/* Abstract Background Shapes */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '50vw',
          height: '50vw',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          filter: 'blur(100px)'
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '24px', letterSpacing: '-0.02em' }}>
              Buen Camino!
            </h1>
            <p style={{ fontSize: '1.5rem', marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px', opacity: 0.9 }}>
              The modern companion for your spiritual journey to Santiago de Compostela.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <Link href="/routes" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
                Start Your Journey
              </Link>
              <Link href="/community" className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', backdropFilter: 'blur(10px)', padding: '16px 32px', fontSize: '1.1rem' }}>
                Join Community
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container">
          <div className="section-title">Everything You Need</div>
          <div className="section-subtitle">Designed for pilgrims, by pilgrims.</div>

          <div className="grid grid-3">
            {[
              { title: 'Interactive Maps', icon: Map, desc: 'Detailed routes, elevation profiles, and offline capabilities.', href: '/routes' },
              { title: 'Pilgrim Chat', icon: Users, desc: 'Connect with other pilgrims nearby. Share tips and make friends.', href: '/chat' },
              { title: 'Book Stays', icon: BedDouble, desc: 'Find and book Albergues, Hostels, and Hotels along the way.', href: '/accommodation' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ textAlign: 'center', padding: '48px 24px' }}
              >
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: 'var(--surface)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  color: 'var(--primary)'
                }}>
                  <feature.icon size={32} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-light)', marginBottom: '24px' }}>{feature.desc}</p>
                <Link href={feature.href} style={{ color: 'var(--secondary)', fontWeight: 600 }}>Learn more →</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation / Support Section */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '48px' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '24px', color: 'var(--text)' }}>
              Support the Spirit of the Camino
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '32px' }}>
              SantiaGoo is built with love for the pilgrim community. Your donations help us maintain the servers and keep the maps updated.
            </p>
            <Link href="/donate" className="btn btn-primary">
              <Heart size={20} />
              Make a Donation
            </Link>
          </div>
          <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: '400px',
              aspectRatio: '1',
              borderRadius: '24px',
              background: 'linear-gradient(45deg, #FFCC00, #F7931A)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '5rem'
            }}>
              🐚
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
