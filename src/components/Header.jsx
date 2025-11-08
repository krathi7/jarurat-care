import React from 'react';

export default function Header() {
  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <h1 className="brand">Jarurat Care</h1>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#quotes">Quotes</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
