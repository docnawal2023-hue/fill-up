import React from 'react';

const Hero = () => {
  return (
    <div style={{
      backgroundColor: 'var(--primary-yellow)',
      padding: '127px 20px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        left: '-50px',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-80px',
        right: '-20px',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h1 className="animate-fade-in-up" style={{
          fontSize: '4rem',
          lineHeight: 1.1,
          marginBottom: '20px',
          color: 'var(--dark-brown)',
          textTransform: 'uppercase'
        }}>
          Taste The <span style={{ color: 'white', textShadow: '2px 2px 0px var(--dark-brown)' }}>Legend</span>
        </h1>
        <p className="animate-fade-in-up delay-100" style={{
          fontSize: '1.2rem',
          maxWidth: '600px',
          margin: '0 auto 40px',
          color: 'var(--dark-brown)',
          fontWeight: 500
        }}>
          Experience the finest Doners, loaded pizzas, and irresistible sides. Prepared fresh with quality ingredients.
        </p>

        <div className="animate-fade-in-up delay-200" style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <a href="#menu" style={{
            backgroundColor: 'var(--dark-brown)',
            color: 'var(--primary-yellow)',
            padding: '15px 35px',
            borderRadius: '30px',
            fontWeight: 800,
            fontSize: '1.1rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            display: 'inline-block'
          }} className="hover-lift">
            View Menu
          </a>
          <a href="#branches" style={{
            backgroundColor: 'transparent',
            border: '2px solid var(--dark-brown)',
            color: 'var(--dark-brown)',
            padding: '13px 33px',
            borderRadius: '30px',
            fontWeight: 800,
            fontSize: '1.1rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            display: 'inline-block'
          }} className="hover-lift">
            Order Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
