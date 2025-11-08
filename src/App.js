import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Quotes from './components/Quotes';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './styles.css';

function App(){
  return (
    <>
      <Header />
      <main className="container">
        <Hero />
        <About />
        <Quotes />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
export default App;
