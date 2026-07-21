import React from 'react';
import { ShoppingBag, Menu as MenuIcon, Clock } from 'lucide-react';

const Header = () => {
  return (
    <header style={{ backgroundColor: 'var(--primary-yellow) ',position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000}} className="transition-all animate-fade-in-up ">
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '20px',
        
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ 
            backgroundColor: 'var(--dark-brown)', 
            color: 'var(--bg-cream)',
            padding: '10px 15px',
            borderRadius: '12px',
            fontWeight: '900',
            fontSize: '1.5rem',
            lineHeight: 1,
            letterSpacing: '-1px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <span>Fill</span>
            <span>UP</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: '800', color: 'var(--dark-brown)', fontSize: '1.2rem' }}>Quality & Quantity</span>
            <span style={{ color: 'var(--dark-brown)', fontSize: '0.9rem', fontWeight: '500' }}>Doner • Pizza • Fries</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px', 
            backgroundColor: 'rgba(255,255,255,0.3)', 
            padding: '6px 12px', 
            borderRadius: '20px',
            color: 'var(--dark-brown)',
            fontWeight: '700',
            fontSize: '0.95rem'
          }}>
            <Clock size={16} />
            <span>3:30 PM - 1:30 AM</span>
          </div>
          <a href="#menu" style={{
            color: 'var(--dark-brown)',
            fontWeight: 800,
            fontSize: '1.1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }} className="hover-lift">
            Menu
          </a>
          <a href="#branches" style={{
            color: 'var(--dark-brown)',
            fontWeight: 800,
            fontSize: '1.1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }} className="hover-lift">
            Branches
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
