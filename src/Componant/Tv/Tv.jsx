import'react'
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ReadMoreArea from '@foxeian/react-read-more';

export default function Tv() {

  const[tv,setTv] = useState([]);

  async function tvTrends() {

    let {data} = await axios.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=44ee5523e457e74020effc2bddc4592e`);
      console.log(data.results);
      setTv(data.results)
  }

  useEffect(() => {
    tvTrends()
  }, []);

  const buttonStyle = {
  color: "white",
  fontSize: "1rem",
  textDecoration: "none",
  backgroundColor:"#0d6efd",
  display:"block",
  position: "relative",
  bottom:"0",
  width:"100%"
  
  // Add any other CSS styles as needed
};

  return <>
  <div className='container'>
    <div className="row">
      <div className="col md 4"></div>
      <div className="col md 4 bg-info mt-5 mb-5">
       <h2 className='text-white text-center'>TV Page</h2> 
      </div>
      <div className="col md 4"></div>
    </div>
    <div className="row">
      
      {tv.map((items)=><div className="col-lg-3 col-md-6" key={items.id}>
        <div className="card mb-5">
          {/* link to tv details */}
          <Link to={`/tvdetails/${items.id}`} className='text-decoration-none '>
          {/* div for hover */}
            <div className="position-relative">
              <img src={'https://image.tmdb.org/t/p/w500/'+items.backdrop_path} className="card-img-top" alt="..."/>
              <div className="imgLayer">
                <div className="imgInfo">
                  <h4>{items.name}</h4>
                </div>
              </div> 
              {items.vote_average?<div className='p-2 bg-info text-white position-absolute top-0 end-0'>{items.vote_average?.toFixed(1)}</div>:""} 
            </div>
            {/* end link */}
            </Link>
            <div className="card-body">
              <h5 className="card-title text-primary fw-bold fs-4">{items.name}</h5>
              <ReadMoreArea
                  className="card-text"
                  buttonStyle={buttonStyle}
                  lettersLimit={50} // limit of letters (100 letters)
                >
              {items.overview}
              </ReadMoreArea>
              {/* <Link to="#" className="btn btn-primary">Go somewhere</Link> */}
            </div>
          </div>
        </div>  
      )}
      
    </div>
  </div>
  </>
}
