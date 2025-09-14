import axios from 'axios';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from "yup";
import registerImg from '../../image/20944201.jpg';
import toast from 'react-hot-toast';

export default function Login({SaveLoginData}) {

  let navigate = useNavigate();

  async function LoginData(values) {
    
    let{data} = await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signIn`, values);
    console.log(data);
    localStorage.setItem("token", data.token);
    SaveLoginData;
    toast.success('success Welcom to home');
    navigate("/home")
  }

  let validationSchema = Yup.object({
    email:Yup.string().email('Invalid email address').required('your email is required'),
    password:Yup.string().matches(/^[A-Z][a-z-0-9]{5,8}$/ , 'Password must start with capital latter').required('your password is required')
  })

  let formik = useFormik({
    initialValues:{
      email:"",
      password:""
    },
    validationSchema:validationSchema,
    onSubmit:(values)=>LoginData(values)
  })
  return <>
  <div className='container p-5'>
    <div className="row justify-content-center align-items-center">
      <div className="col-md-6">
        <img className='w-100' src={registerImg} alt="register image" />
      </div>
      <div className="col-md-6">
        <form onSubmit={formik.handleSubmit}>
          {/* email */}
          <div className="form-group">
            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-bold text-info fs-5">Email address</label>
              <input type="email" className="form-control" id="email" name='email' placeholder="name@example.com" value={formik.values.email} onChange={formik.handleChange} />
              {formik.errors.email&&formik.touched.email?<div className='alert alert-danger'>{formik.errors.email}</div>:""}
            </div>
          </div>

          {/* password */}
          <div className="form-group">
            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-bold text-info fs-5">password</label>
              <input type="password" className="form-control" id="password" name='password' placeholder="Enter your password" value={formik.values.password} onChange={formik.handleChange} />
              {formik.errors.password&&formik.touched.password?<div className='alert alert-danger'>{formik.errors.password}</div>:""}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg">Login</button>
        </form>
      </div>
    </div>
    
  </div>
    
  </>
}
