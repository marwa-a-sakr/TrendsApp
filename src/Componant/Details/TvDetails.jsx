import 'react'
import axios from 'axios';
import { useEffect } from 'react';
import {useParams} from "react-router-dom";
import { useState } from 'react';

export default function TvDetails() {

  const[tvdetails , setTvDetails] = useState([])

  let{id} = useParams();

  async function TvDetails(id) {
    
    let {data} = await axios.get(`https://api.themoviedb.org/3/tv/${id}?api_key=44ee5523e457e74020effc2bddc4592e`)
    console.log(data);
    setTvDetails(data);
  }

  useEffect(() => {
    TvDetails(id)
  }, []);

  return <>
  <div className='container'>
    <div className="row">
      <div className="col-md-4">
        <img src={'https://image.tmdb.org/t/p/w500/'+tvdetails.backdrop_path} className="" alt="..."/>
      </div>
      <div className="col-md-2"></div>
      <div className="col-md-6">
        <h2>Tv Title: {tvdetails.name}</h2>
        <p>Overview: {tvdetails.overview}</p>
        <ul>{tvdetails.genres?.map(genres=><li key={tvdetails.id}>{genres.name}</li>)}</ul>
        <p>Number of EP: {tvdetails.number_of_episodes}</p>
        <p>Vote Avarage: {tvdetails.vote_average?tvdetails.vote_average?.toFixed(1):""}</p>
        <p>Vote Count: {tvdetails.vote_count?tvdetails.vote_count?.toFixed(1):""}</p>
        <p>First Air Date: {tvdetails.first_air_date}</p>
      </div>
    </div>
  </div>
  </>
}
