import 'react';
// import moviestyle from "../Movies/Movies.module.css";
import axios from 'axios';
import { useEffect , useState } from 'react';
import {Link} from 'react-router-dom';
import ReadMoreArea from '@foxeian/react-read-more';

export default function Movies() {

  const [movies,setMovies] = useState([]);

    async function moviesTrend(){

       let {data} = await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=44ee5523e457e74020effc2bddc4592e`);
       console.log(data.results);
      setMovies(data.results);
    }

    useEffect(() => {
      moviesTrend()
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
       <h2 className='text-white text-center'>Movie Page</h2> 
      </div>
      <div className="col md 4"></div>
    </div>
      <div className="row">
        {movies.map((item)=><div className="col-lg-3 col-md-6" key={item.id}>
          <div className="card mb-5 rounded-top-5">
            {/* link to movie details */}
            <Link to={`/moviedetails/${item.id}`} className='text-decoration-none '>
            {/* div for hover */}
            <div className="position-relative">
              <img src={'https://image.tmdb.org/t/p/w500/'+item.poster_path} className="card-img-top rounded-top-5" alt="..." />
              <div className="imgLayer">
                <div className="imgInfo">
                  <h4>{item.title}</h4>
                </div>
              </div>  
              {item.vote_average?<div className='p-2 bg-info text-white position-absolute top-0 end-0'>{item.vote_average?.toFixed(1)}</div>:""}
            </div>
            {/* end hover */}
            </Link>

            <div className="card-body">
              <h5 className="card-title">{item.title}</h5>
              <ReadMoreArea
                  className="card-text"
                  buttonStyle={buttonStyle}
                  lettersLimit={50} // limit of letters (100 letters)
                >
                  {item.overview}
              </ReadMoreArea>
              {/* <p className="card-text h-25 overflow-hidden">{item.overview}</p>
              <Link to="#" className="btn btn-primary">Go somewhere</Link> */}
            </div>
          </div>
        </div>)}
      </div>
    </div>
  </>
}

