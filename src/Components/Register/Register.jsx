import React, { useContext, useState } from 'react'
import style from './Register.module.css'
import noteIcon from './../../assets/animatedIcons/noteIcon.json'
import Lottie from 'lottie-react'
import { useFormik } from 'formik'
import { Link, useNavigate } from 'react-router-dom'
import { number, object, string } from 'yup'
import axios from 'axios'
import { BarLoader } from 'react-spinners'
import { UserContext } from '../../context/UserContext.jsx'

export default function Register() {

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const { theme, toggleTheme } = useContext(UserContext);

  const navigate = useNavigate();

  async function registerSubmit(values) {
    setLoading(true);
    setApiError(null);

    try {
      const { data } = await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signUp`, values);

      if (data?.msg === "done") {
        navigate('/login');
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.msg || "Registration failed. Please try again.";
      setApiError(errorMessage);
    } finally {
      setLoading(false);
    }

  }

  const validationSchema = object({
    name: string().required("Name is required").min(3, "Minimum name length is 3").max(150, "Maximum Name Length is 150"),
    email: string().email(/^[a-zA-Z0-9._%+-]+@(gmail|yahoo)\.com$/, "This Email is not valid").required("Email is required"),
    password: string().required("Password is required").matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/, "Password must be At least 8 characters, At least one uppercase letter, At least one lowercase letter, At least one digit, At least one special character from @$!%*?&#"),
    phone: string().matches(/^01[0125][0-9]{8}$/, "This is not an Egyptian Number, Ex: 01060683508").required("Phone is required"),
    age: number().min(7, "Minimum age is 7 years old").max(100, "Maximum age is 100 years old").required("Age is required")
  })




  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      phone: ""
    }, onSubmit: registerSubmit,
    validationSchema
  })
  return <>




    <section className='vh-100 d-flex justify-content-center align-items-center'>
      <div className={`${style.registerForm} p-3 text-center rounded-3`}>
        <header className='d-flex align-items-center justify-content-between gap-3'>
          <div className='d-flex align-items-center'>
            <Lottie className={`${style.logo}`} animationData={noteIcon} />
            <h2 className={`${style.title}`}>Notes</h2>
          </div>
          <button type='button' className={`${style.themeToggle}`} onClick={toggleTheme}>
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'} me-2`}></i>
            {theme === 'dark' ? 'Light' : 'Dark'} mode
          </button>
        </header>
        <h2>Register</h2>
        <p className='text-secondary'>Create an account</p>

        {apiError ? <div className='alert alert-danger'>{apiError}</div> : null}


        <form onSubmit={formik.handleSubmit}>
          <div className={`${style.name}`}>
            <input type="text" id='name' name='name' className={`${style.input}`} placeholder='Full Name' onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.name && formik.touched.name ? <p className='text-danger py-2 text-start'>{formik.errors.name}</p> : null}
            <label className={`${style.label}`}>Full Name</label>
          </div>
          <div className={`${style.name}`}>
            <input type="email" id='email' name='email' className={`${style.input}`} placeholder='Email' onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.email && formik.touched.email ? <p className='text-danger py-2 text-start'>{formik.errors.email}</p> : null}
            <label className={`${style.label}`}>Email</label>
          </div>
          <div className={`${style.name}`}>
            <input type="password" id='password' name='password' className={`${style.input} `} placeholder='Password' onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.password && formik.touched.password ? <p className='text-danger py-2 text-start'>{formik.errors.password}</p> : null}
            <label className={`${style.label}`}>Password</label>
          </div>


          <div className='d-flex justify-content-between'>


            <div className={`${style.name} d-flex flex-column position-relative`}>
              <input type="tel" id='phone' name='phone' className={`${style.input}`} placeholder='Phone' onChange={formik.handleChange} onBlur={formik.handleBlur} />

              <label className={`${style.label}`}>Phone</label>

              {formik.errors.phone && formik.touched.phone ? <p className={`${style.validationMessage} text-danger text-start`}>{formik.errors.phone}</p> : null}
            </div>


            <div className={`${style.name} d-flex flex-column position-relative`}>
              <input type="number" id='age' name='age' className={`${style.input}`} placeholder='Age' onChange={formik.handleChange} onBlur={formik.handleBlur} />

              <label className={`${style.label}`}>Age</label>

              {formik.errors.age && formik.touched.age ? <p className={`${style.validationMessage} text-danger text-start`}>{formik.errors.age}</p> : null}
            </div>


          </div>

          <div className="submitBtn text-center mt-4 text-center">
            {loading ? <BarLoader
              color='var(--accent-contrast)'
              size={30}
              cssOverride={
                {
                  "backgroundColor": "var(--accent)",
                  "width": "50%",
                  "margin": "auto"
                }
              }
            /> :
              <button className={`${style.submitBtn} mt-3`} type='submit'>Submit</button>
            }
          </div>

        </form>

        <p className='text-secondary pt-3'>Already have an account <Link to={'/login'} className={`${style.login}`}>Login</Link></p>
      </div>
    </section>
  </>
}
