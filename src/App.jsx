import 'react'
import Movies from './Componant/Movies/Movies';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Componant/Layout/Layout';
import Home from './Componant/Home/Home';
import Tv from './Componant/Tv/Tv';
import Login from './Componant/Auth/Login';
import Register from './Componant/Auth/Register';
import MovieDetails from './Componant/Details/MovieDetails';
import TvDetails from './Componant/Details/TvDetails';
import { Toaster } from 'react-hot-toast';
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from 'react';

export default function App() {

  let [logindata , setLoginData] = useState(null);

  function SaveLoginData() {
    let encodedToken = localStorage.getItem("token");
    let decodedToken = jwtDecode(encodedToken);
    console.log(decodedToken);
    setLoginData(decodedToken);
  }

  useEffect(() => {
    if (localStorage.getItem("token")!=null) {
      SaveLoginData()
    }
  }, []);

  let routers = createBrowserRouter([
    {path:'',element:<Layout logindata={logindata} setLoginData={setLoginData}/>,children:[
      {path:"movies",element:<Movies/>},
      {path:"tv",element:<Tv/>},
      {path:"moviedetails/:id",element:<MovieDetails/>},
      {path:"tvdetails/:id",element:<TvDetails/>},
      {path:"home",element:<Home/>},
      {index:true,element:<Login SaveLoginData={SaveLoginData}/>},
      {path:"register",element:<Register/>}
    ]}
  ])
  return( 
  <>
    <Toaster/>
    <RouterProvider router={routers}></RouterProvider>
  </>
  );
}
