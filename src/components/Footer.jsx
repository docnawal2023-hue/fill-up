import React from 'react';
import { MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--dark-brown)',
      color: 'var(--bg-cream)',
      padding: '60px 20px 30px',
      marginTop: '40px'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '40px'
      }}>
        <div style={{ flex: '1 1 300px' }}>
          <div style={{
            color: 'var(--primary-yellow)',
            fontWeight: '900',
            fontSize: '2rem',
            lineHeight: 1,
            letterSpacing: '-1px',
            marginBottom: '15px'
          }}>
            Fill<br />UP
          </div>
          <p style={{ opacity: 0.8, maxWidth: '300px', lineHeight: 1.6 }}>
            Quality & Quantity. Serving the best doners, loaded fries, and signature pizzas in town.
          </p>
        </div>

        <div style={{ flex: '1 1 200px' }}>
          <h4 style={{ color: 'var(--primary-yellow)', fontSize: '1.2rem', marginBottom: '20px' }}>Contact</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', opacity: 0.9 }}>
            <Phone size={18} />
            <span>0336-330-3306</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', opacity: 0.9 }}>
            <Phone size={18} />
            <span>0339-3939-353</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', opacity: 0.9 }}>
            <MapPin size={18} style={{ flexShrink: 0, marginTop: '4px' }} />
            <span>Check out our branches!<br />Also available on foodpanda</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
            <a href="https://www.instagram.com/fill.upofficial/" target="_blank" rel="noopener noreferrer" className="hover-lift" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://www.facebook.com/Fillupofficial/" target="_blank" rel="noopener noreferrer" className="hover-lift" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        marginTop: '50px',
        paddingTop: '20px',
        textAlign: 'center',
        opacity: 0.6,
        fontSize: '0.9rem'
      }}>
        © {new Date().getFullYear()} Fill Up Doner. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
