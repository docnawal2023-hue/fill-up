import React from 'react';
import { MapPin, Star, Phone, MessageCircle } from 'lucide-react';

const Branches = () => {
  const branches = [
    {
      name: "Fill Up",
      address: "475 D Ground, opposite Social welfare department Office, Faisalabad",
      phone: "0336-330-3306",
      whatsapp: "923363303306",
      rating: "4.4",
      reviews: "115",
      type: "Doner kebab restaurant",
      highlight: "Highly recommended to visit here and taste best donner in the city .."
    },
    {
      name: "Fill Up Doner-Jinnah Colony",
      address: "Business Center, Chatri Wali Ground, Faisalabad",
      phone: "0339-3939-353",
      whatsapp: "923393939353",
      rating: "4.4",
      reviews: "13",
      type: "Doner kebab restaurant",
      highlight: "Small pickup point butt taste is good 👍"
    }
  ];

  return (
    <div id="branches" className="container" style={{ padding: '60px 20px', borderTop: '1px solid rgba(119, 119, 119, 0.1)' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }} className="animate-fade-in-up">
        <h2 style={{ fontSize: '2.5rem', color: 'var(--dark-brown)', textTransform: 'uppercase', letterSpacing: '1px' }}>Our Branches in Faisalabad</h2>
        <div style={{ height: '4px', width: '60px', backgroundColor: 'var(--accent-orange)', margin: '20px auto 0', borderRadius: '2px' }}></div>
      </div>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>
        {branches.map((branch, index) => (
          <div key={index} className={`hover-lift animate-fade-in-up delay-${(index + 1) * 100}`} style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '16px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            border: '1px solid rgba(119, 119, 119, 0.1)',
            flex: '1 1 350px',
            maxWidth: '500px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '10px' }}>{branch.name}</h3>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '15px' }}>
              <span style={{ fontWeight: 700, color: 'var(--text-dark)' }}>{branch.rating}</span>
              <div style={{ display: 'flex', color: 'var(--primary-yellow)' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < 4 || (index === 0 && i === 4) ? "currentColor" : "none"} />
                ))}
              </div>
              <span style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>({branch.reviews})</span>
              <span style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>• {branch.type}</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '15px' }}>
              <MapPin size={20} style={{ color: 'var(--accent-orange)', flexShrink: 0, marginTop: '2px' }} />
              <p style={{ color: 'var(--gray)', lineHeight: 1.5 }}>{branch.address}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <Phone size={20} style={{ color: 'var(--accent-orange)', flexShrink: 0 }} />
              <p style={{ color: 'var(--dark-brown)', fontWeight: 600 }}>{branch.phone}</p>
            </div>
            
            <div style={{ 
              backgroundColor: 'var(--bg-cream)', 
              padding: '15px', 
              borderRadius: '8px',
              borderLeft: '4px solid var(--primary-yellow)',
              marginBottom: '20px',
              flexGrow: 1
            }}>
              <p style={{ color: 'var(--dark-brown)', fontStyle: 'italic', fontSize: '0.95rem', margin: 0 }}>
                "{branch.highlight}"
              </p>
            </div>

            <a 
              href={`https://wa.me/${branch.whatsapp}?text=Hello! I would like to place an order.`} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                backgroundColor: '#25D366', // WhatsApp color
                color: 'white',
                padding: '12px',
                borderRadius: '8px',
                fontWeight: 700,
                textDecoration: 'none',
                marginTop: 'auto'
              }}
              className="hover-lift"
            >
              <MessageCircle size={20} />
              Order on WhatsApp
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Branches;
