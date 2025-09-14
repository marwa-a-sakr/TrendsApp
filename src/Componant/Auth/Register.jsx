import 'react'
 import { useFormik } from 'formik';
 import * as Yup from 'yup';
 import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import registerImg from '../../image/20944201.jpg';
import toast from 'react-hot-toast';

export default function Register() {

  let navigate = useNavigate()

  async function RegisterData(values) {

    let {data} = await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signUp` , values);
    console.log(data);
    toast.success('success Welcom to login');
    navigate("/");
  }

  let validationSchema = Yup.object({
    name:Yup.string().max(15,'your name should be less than 15').required('your name is reuired'),
    email:Yup.string().email('invalid email').required('your email is required'),
    password:Yup.string().matches(/^[A-z][a-z-0-9]{5,8}$/ ,'invalid password' ).required('your password is required'),
    age:Yup.string().required('your age is required'),
    phone:Yup.string().matches(/^01[0125][0-9]{8}$/ ,'phone is valid').required('your phone is required')
  })

  let formik = useFormik({
    initialValues:{
      name:"",
      email: "", 
      password: "",
      age:"",
      phone:""
     },
     validationSchema:validationSchema,
     onSubmit:(values) => RegisterData(values)
  })
  return <>
  <div className='container p-5'>
    <div className="row">
      <div className="col-md-6">
        <img className='w-100' src={registerImg} alt="register image" />
      </div>
      <div className="col-md-6">
        <form onSubmit={formik.handleSubmit}>
          {/* fullname */}
          <div className="form-group">
            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-bold text-info fs-5">Full Name</label>
              <input type="text" className="form-control" id="name" name='name'  placeholder="Enter your full name" value={formik.values.name} onChange={formik.handleChange} />
              {formik.errors.name&&formik.touched.name?<div className='alert alert-danger'>{formik.errors.name}</div>:""}
            </div>
          </div>

          

          {/* email */}
          <div className="form-group">
            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-bold text-info fs-5">Email address</label>
              <input type="email" name='email' className="form-control" id="email" placeholder="name@example.com" value={formik.values.email} onChange={formik.handleChange}/>
              {formik.errors.email&&formik.touched.email?<div className='alert alert-danger'>{formik.errors.email}</div>:""}
            </div>
          </div>
          

          {/* password */}
          <div className="form-group">
            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-bold text-info fs-5">Password</label>
              <input type="password" name='password' className="form-control" id="password" placeholder="*********" value={formik.values.password} onChange={formik.handleChange}/>
              {formik.errors.password&&formik.touched.password?<div className='alert alert-danger'>{formik.errors.password}</div>:""}
            </div>
          </div>
          

          {/* age */}
          <div className="form-group">
            <div className="mb-3">
              <label htmlFor="age" className="form-label fw-bold text-info fs-5">Age</label>
              <input type="number" name='age' className="form-control" id="age" placeholder="Enter your age" value={formik.values.age} onChange={formik.handleChange}/>
              {formik.errors.age&&formik.touched.age?<div className='alert alert-danger'>{formik.errors.age}</div>:""}
            </div>
          </div>
          

          {/* phone */}
          <div className="form-group">
            <div className="mb-3">
              <label htmlFor="phone" className="form-label fw-bold text-info fs-5">Phone</label>
              <input type="tell" name='phone' className="form-control" id="phone" placeholder="Enter your phone number" value={formik.values.phone} onChange={formik.handleChange}/>
              {formik.errors.phone&&formik.touched.phone?<div className='alert alert-danger'>{formik.errors.phone}</div>:""}
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary btn-lg">Register</button>
        </form>
      </div>
    </div>
  </div>  
  </>
}
