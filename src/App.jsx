import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Branches from './components/Branches';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Hero />
      <div id="menu" style={{ flexGrow: 1 }}>
        <Menu />
      </div>
      <Branches />
      <div id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default App;
