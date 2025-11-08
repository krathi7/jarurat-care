import React, { useState, useEffect } from "react";

export default function Quotes() {
 
  const quotes = [
    {
      content: "You beat cancer by how you live, why you live, and in the manner in which you live.",
      author: "Stuart Scott",
    },
    {
      content: "Cancer is a word, not a sentence.",
      author: "John Diamond",
    },
    {
      content: "You never know how strong you are until being strong is your only choice.",
      author: "Bob Marley",
    },
    {
      content: "Hope is the ability to hear the music of the future. Faith is the courage to dance to it today.",
      author: "Peter Kuzmic",
    },
    {
      content: "Strength does not come from physical capacity. It comes from an indomitable will.",
      author: "Mahatma Gandhi",
    },
    {
      content: "Once you choose hope, anything’s possible.",
      author: "Christopher Reeve",
    },
  ];

  const [currentQuote, setCurrentQuote] = useState({});

 
  const getRandomQuote = () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(random);
  };

  
 useEffect(() => {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  setCurrentQuote(random);
  // eslint-disable-next-line
}, []);

  return (
    <section id="quotes" className="quotes-section" aria-labelledby="quotes-heading">
      <div className="container-sm">
        <h3 id="quotes-heading">Words of Hope</h3>

        <div className="quote-card" aria-live="polite">
          <blockquote className="quote">“{currentQuote.content}”</blockquote>
          <p className="author">— {currentQuote.author}</p>
        </div>

        <div className="quote-actions" style={{ marginTop: 16 }}>
          <button onClick={getRandomQuote} className="btn-quote">
            New Quote
          </button>
        </div>
      </div>
    </section>
  );
}
