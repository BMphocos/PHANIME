import React, { useEffect, useState } from 'react'
import './Player.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { useNavigate, useParams } from 'react-router-dom'


function Player() {

  const {id} = useParams()
  const navigate = useNavigate();

  const [apiData,setApiData] = useState({
    name: "",
    key: "",
    published_at:"",
    typeof: ""
  })


  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhODk0MmFlOWE3ZDc1MTJmZmVhZjY2ODM3MGI0ZTgzZCIsIm5iZiI6MTc1NTkyMDYxNy41Miwic3ViIjoiNjhhOTM4ZTljZGJmOGNjYTczNjZmYzJiIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.YwGhZuSW4TPilczUYVTuZ1XMYIjJEN-0cSyc5BxGVFc'
  }
};

useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(Response => Response.json())
  .then(Response => setApiData(Response.results[0]))
  .catch(err => console.error(err));

},[])






  return (
    <div className='player'>
      <FontAwesomeIcon icon={faArrowLeft} className='icons' onClick={()=>{navigate(-2)}} />
      <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`}  title='trailer' frameborder="0" allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
      
    </div>
  )
}

export default Player
