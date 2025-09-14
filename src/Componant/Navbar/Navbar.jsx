import {Link} from "react-router-dom";
import logo from "../../image/golden-elegant-logo-with-frame.png";
import { useNavigate } from 'react-router-dom';

export default function Navbar({logindata, setLoginData}) {

  let navigate = useNavigate();

  function Logout(){
    localStorage.removeItem("token");
    setLoginData(null);
    navigate("/")
  }

  return <>
    <nav className="navbar navbar-expand-lg bkg-gridnet text-white">
  <div className="container-fluid">
    <Link className="navbar-brand text-white" href="#">
      <img src={logo} alt="Logo" width="60" height="60" className="d-inline-block align-text-center" />
      Trends
    </Link>
    <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      {logindata? 
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active text-white" aria-current="page" to="home">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="Movies">Movies</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="tv">TV</Link>
        </li>
      </ul>
      :""}
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        {logindata?
        <li className="nav-item">
          <Link className="nav-link text-white" to="" onClick={Logout}>Logout</Link>
        </li>
        :<>
          <li className="nav-item">
            <Link className="nav-link text-white" to="register">Register</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="">Login</Link>
          </li>
        </>}
        
      </ul>
    </div>
  </div>
</nav>


  </>
}
