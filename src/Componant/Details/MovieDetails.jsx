import 'react';
import axios from 'axios';
import { useEffect } from 'react';
import {useParams} from "react-router-dom";
import { useState } from 'react';

export default function MovieDetails() {

   let {id} = useParams();

   const[moviedetails , setMovieDetails] = useState({})

  async function movieDetails(id){
     
    let {data} = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=44ee5523e457e74020effc2bddc4592e`);
    console.log(data);
    setMovieDetails(data);
  }

  useEffect(() => {
    movieDetails(id)
  }, []);

  return <>
  <div className='container'>
    <div className="row">
      <div className="col-md-4">
       <img src={'https://image.tmdb.org/t/p/w500/'+moviedetails.poster_path} alt="..." />
      </div>
      <div className="col-md-8">
        <h2>Movie Title: {moviedetails.title}</h2>
        <p>Overview: {moviedetails.overview}</p>
        <ul>
          {moviedetails.genres?.map(genres=><li key={moviedetails.id}>{genres.name}</li>)}
        </ul>
        <p>Releas Date: {moviedetails.release_date}</p>
        <p>Vote Avarage: {moviedetails.vote_average?moviedetails.vote_average?.toFixed(1):""}</p>
        <p>Vote Count: {moviedetails.vote_count?moviedetails.vote_count?.toFixed(1):""}</p>
        
      </div>
      
    </div>
  </div>
  </>
}
