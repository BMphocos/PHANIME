import React, { useEffect, useRef,useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'


function TitleCards({title,category}) {
  const [apiData,setApiData] = useState([]);
  
  const cardsRef = useRef();
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhODk0MmFlOWE3ZDc1MTJmZmVhZjY2ODM3MGI0ZTgzZCIsIm5iZiI6MTc1NTkyMDYxNy41Miwic3ViIjoiNjhhOTM4ZTljZGJmOGNjYTczNjZmYzJiIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.YwGhZuSW4TPilczUYVTuZ1XMYIjJEN-0cSyc5BxGVFc'
  }
};


  const handlewheel = (event)=>{
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(()=>{

    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(Response => Response.json())
  .then(Response => setApiData(Response.results))
  .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel',handlewheel);
  
  },[]);

  return (
    <div className='titlecards'>
      <h2>{title?title:"Popular on PHAIME"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((Card,index)=>{
          return <Link to={`/player/${Card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+Card.backdrop_path} alt="" />
            <p>{Card.original_title}</p>
          </Link>
        })}
      </div>
      
    </div>
  )
}

export default TitleCards
