import React from 'react';

const MenuItemCard = ({ title, description, price, secondaryPrice, secondaryLabel, badge, delay, image }) => {
  return (
    <div className={`hover-lift animate-fade-in-up delay-${delay}`} style={{
      backgroundColor: 'white',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      border: '1px solid rgba(119, 119, 119, 0.1)'
    }}>
      <div style={{
        height: '180px',
        backgroundColor: 'var(--bg-cream)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        {image && (
          <img 
            src={image} 
            alt={title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            onError={(e) => {
              e.target.style.display = 'none';
              if(e.target.nextSibling) e.target.nextSibling.style.display = 'block';
            }}
          />
        )}
        <div style={{ 
          display: image ? 'none' : 'block',
          color: 'var(--gray)', 
          opacity: 0.5,
          fontWeight: 600,
          fontSize: '1.2rem'
        }}>
          {title} Image Placeholder
        </div>
        
        {badge && (
          <div style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
          }} className="badge badge-accent">
            {badge}
          </div>
        )}
      </div>
      
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '8px', color: 'var(--text-dark)' }}>{title}</h3>
        {description && (
          <p style={{ 
            color: 'var(--gray)', 
            fontSize: '0.9rem', 
            lineHeight: 1.5,
            marginBottom: '20px',
            flexGrow: 1,
            whiteSpace: 'pre-wrap'
          }}>
            {description}
          </p>
        )}
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-end',
          marginTop: 'auto'
        }}>
          <div>
            <div style={{ color: 'var(--gray)', fontSize: '0.8rem', fontWeight: 600 }}>PRICE</div>
            <div style={{ color: 'var(--accent-orange)', fontSize: '1.5rem', fontWeight: 800 }}>
              Rs {price}
            </div>
          </div>
          
          {secondaryPrice && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: 'var(--gray)', fontSize: '0.8rem', fontWeight: 600 }}>{secondaryLabel}</div>
              <div style={{ color: 'var(--dark-brown)', fontSize: '1.2rem', fontWeight: 700 }}>
                Rs {secondaryPrice}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;
