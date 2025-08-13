import React, { useEffect, useRef, useState } from 'react';
import './TitleCards.css';
import { Link } from 'react-router-dom';

const TitleCards = ({ title,category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNzFmOGU0NTEyZTdlZjRhOGIzMWQwZDU2OGMwMDE0YyIsIm5iZiI6MTc1NTA4MTk3Ny4yMjIwMDAxLCJzdWIiOiI2ODljNmNmOWM2OWYwNTE1MWUyNjhjMWIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.d98yOxLEwpneISAnCkS11yLdtiIy6XiY0vrJ5ifHU4o'

    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${category || "now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results || []))
      .catch(err => console.error(err));

    const handleWheel = (event) => {
      event.preventDefault();
      cardsRef.current.scrollLeft += event.deltaY;
    };

    const cardsEl = cardsRef.current;
    cardsEl.addEventListener('wheel', handleWheel);

    return () => {
      cardsEl.removeEventListener('wheel', handleWheel);
    };
  }, [category]);

  return (
    <div className='titlecards'>
      <h2>{title || "Popular on Netflix"}</h2>
      <div className='cards-list' ref={cardsRef}>
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`} className="card" key={index}>
            <img 
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path || ''}`} 
              alt={card.original_title || 'Movie'} 
            />
            <p>{card.original_title || 'Untitled'}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
