import React from 'react';
import MenuItemCard from './MenuItemCard';
import { menuData } from '../data/menuData';

const SectionTitle = ({ title, subtitle, id }) => (
  <div id={id} style={{ textAlign: 'center', marginBottom: '40px', marginTop: '60px', scrollMarginTop: '100px' }} className="animate-fade-in-up">
    <h2 style={{ fontSize: '2.5rem', color: 'var(--dark-brown)', textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</h2>
    {subtitle && <p style={{ color: 'var(--gray)', fontSize: '1.1rem', marginTop: '10px' }}>{subtitle}</p>}
    <div style={{ height: '4px', width: '60px', backgroundColor: 'var(--accent-orange)', margin: '20px auto 0', borderRadius: '2px' }}></div>
  </div>
);

const Menu = () => {
  const categories = [
    { id: 'signature', label: 'Signature Series' },
    { id: 'doners', label: 'Doner Meals' },
    { id: 'addMeals', label: 'Add Meals' },
    { id: 'toppings', label: 'Toppings' },
    { id: 'fries', label: 'Fries' },
    { id: 'pasta', label: 'Pasta & Sides' },
    { id: 'deals', label: 'Doner Deals' }
  ];

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>

      {/* Category Navigation */}
      <div className="category-nav" style={{
        position: 'sticky',
        top: '90px',
        zIndex: 100,
        backgroundColor: 'var(--bg-cream)',
        padding: '30px 0 20px 0',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        borderBottom: '2px solid rgba(210, 180, 140, 0.3)',
        marginBottom: '20px'
      }}>
        {categories.map(cat => (
          <a
            key={cat.id}
            href={`#${cat.id}`}
            className="hover-lift"
            style={{
              padding: '10px 20px',
              backgroundColor: 'var(--primary-yellow)',
              color: 'var(--dark-brown)',
              borderRadius: '25px',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              textDecoration: 'none',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
            }}
          >
            {cat.label}
          </a>
        ))}
      </div>

      {/* Pizza Doner Hero Item */}
      <SectionTitle id="signature" title="Signature Series" subtitle="The best of both worlds" />
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <MenuItemCard
          title={menuData.pizzaDoner.name}
          description={menuData.pizzaDoner.description}
          price={menuData.pizzaDoner.price}
          secondaryPrice={menuData.pizzaDoner.withFriesPrice}
          secondaryLabel="With Fries"
          badge="Bestseller"
          delay="100"
          image="/pizza_doner.png"
        />
      </div>



      {/* Doners */}
      <SectionTitle id="doners" title="Doner Meals" subtitle="Quality & Quantity in every bite" />
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '30px'
      }}>
        {menuData.doner.map((item, index) => (
          <MenuItemCard
            key={item.id}
            title={item.name}
            description={item.description}
            price={item.price}
            secondaryPrice={item.mealPrice}
            secondaryLabel="With Single Meal"
            delay={(index % 5 + 1) * 100}
            image={item.image}
          />
        ))}
      </div>

      {/* Add Meals */}
      <div id="addMeals" style={{ scrollMarginTop: '100px' }}>
        <SectionTitle title="Add Meals" subtitle="Complete your doner" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '30px',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          {menuData.addMeals.map((item, index) => (
            <MenuItemCard
              key={item.id}
              title={item.name}
              description={item.description}
              price={item.price}
              delay={(index % 5 + 1) * 100}
              image={item.image}
            />
          ))}
        </div>
      </div>

      {/* Toppings (New Addition) */}
      <SectionTitle id="toppings" title="Topping Options" subtitle="Customize your doner" />
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '30px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {menuData.toppingOptions.map((item, index) => (
          <MenuItemCard
            key={item.id}
            title={item.name}
            description={item.description}
            price={item.price}
            delay={(index % 5 + 1) * 100}
            image={item.image}
          />
        ))}
      </div>

      {/* Fries & Pasta */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '60px' }}>
        <div style={{ flex: '1 1 min(100%, 400px)' }}>
          <SectionTitle id="fries" title="Loaded Fries" subtitle="Perfect for sharing (or not)" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {menuData.fries.map((item, index) => (
              <div key={item.id} className={`hover-lift animate-fade-in-up delay-${(index % 5 + 1) * 100}`} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px',
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                border: '1px solid rgba(119, 119, 119, 0.1)'
              }}>
                <span style={{ fontWeight: '700', fontSize: '1.2rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center' }}>
                  <img src="/fries_icon.png" alt="fries icon" style={{ width: '28px', height: '28px', marginRight: '12px', objectFit: 'contain' }} onError={(e) => e.target.style.display = 'none'} />
                  {item.name}
                </span>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--accent-orange)', fontWeight: '800', fontSize: '1.2rem' }}>Rs {item.price}</span>
                  {item.fullPrice && <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>Full: Rs {item.fullPrice}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: '1 1 min(100%, 400px)' }}>
          <SectionTitle id="pasta" title="Pasta & Sides" subtitle="Complete your meal" />

          <div className="hover-lift animate-fade-in-up delay-100" style={{
            padding: '25px',
            backgroundColor: 'var(--primary-yellow)',
            borderRadius: '16px',
            marginBottom: '30px'
          }}>
            {menuData.pasta.image && (
              <div style={{
                borderRadius: '12px',
                overflow: 'hidden',
                marginBottom: '20px',
                backgroundColor: 'var(--bg-cream)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img
                  src={menuData.pasta.image}
                  alt={menuData.pasta.name}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
                  }}
                />
                <div style={{
                  display: 'none',
                  color: 'var(--gray)',
                  opacity: 0.5,
                  fontWeight: 600,
                  fontSize: '1.2rem'
                }}>
                  Pasta Image Placeholder
                </div>
              </div>
            )}
            <h3 style={{ fontSize: '1.5rem', color: 'var(--dark-brown)', marginBottom: '10px' }}>{menuData.pasta.name}</h3>
            <p style={{ color: 'var(--dark-brown)', opacity: 0.8, marginBottom: '20px' }}>{menuData.pasta.description}</p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--dark-brown)' }}>HALF</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--dark-brown)' }}>Rs {menuData.pasta.halfPrice}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--dark-brown)' }}>FULL</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--dark-brown)' }}>Rs {menuData.pasta.fullPrice}</div>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '16px', boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-dark)', marginBottom: '20px', borderBottom: '2px solid var(--bg-cream)', paddingBottom: '10px' }}>Add Ons</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              {menuData.addOns.map(addon => (
                <div key={addon.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--gray)', fontWeight: 500 }}>{addon.name}</span>
                  <span style={{ color: 'var(--text-dark)', fontWeight: 700 }}>Rs {addon.price}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Deals */}
      <SectionTitle id="deals" title="Doner Deals" subtitle="Dine In and Take Away Only" />
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '30px',
        marginBottom: '40px'
      }}>
        {menuData.deals.map((item, index) => (
          <MenuItemCard
            key={item.id}
            title={item.name}
            description={item.description}
            price={item.price}
            delay={(index % 5 + 1) * 100}
            image={item.image}
          />
        ))}
      </div>

    </div>
  );
};

export default Menu;
