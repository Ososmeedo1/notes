import React, { useContext, useState } from 'react'
import style from './Login.module.css'
import { Link, useNavigate } from 'react-router-dom';
import { object, string } from 'yup';
import { useFormik } from 'formik';
import Lottie from 'lottie-react';
import noteIcon from './../../assets/animatedIcons/noteIcon.json'
import { UserContext } from '../../context/UserContext.jsx';
import { BarLoader } from 'react-spinners';
import axios from 'axios';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const { setUserToken, theme, toggleTheme } = useContext(UserContext);
  const quickLoginCredentials = {
    email: 'admin1@gmail.com',
    password: 'Admin@123'
  };

  const navigate = useNavigate();

  async function loginSubmit(values) {
    setLoading(true);
    setApiError(null);

    try {
      const { data } = await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signIn`, values);

      if (data?.msg === "done") {
        localStorage.setItem('userToken', data.token);
        setUserToken(data.token);
        navigate('/');
      }
    } catch (error) {
      const errorMessage = error?.response?.data?.msg || "Login failed. Please try again.";
      setApiError(errorMessage);
    } finally {
      setLoading(false);
    }

  }

  function quickLogin() {
    formik.setValues(quickLoginCredentials);
    loginSubmit(quickLoginCredentials);
  }

  const validationSchema = object({
    email: string().email(/^[a-zA-Z0-9._%+-]+@(gmail|yahoo)\.com$/, "This Email is not valid").required("Email is required"),
    password: string().required("Password is required").matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/, "Password must be At least 8 characters, At least one uppercase letter, At least one lowercase letter, At least one digit, At least one special character from @$!%*?&#")
  })




  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    }, onSubmit: loginSubmit,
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

        <h2>Login</h2>

        <p className='text-secondary'>Login into your account</p>

        {apiError ? <div className='alert alert-danger'>{apiError}</div> : null}


        <form onSubmit={formik.handleSubmit}>

          <div className={`${style.name}`}>
            <input type="email" id='email' name='email' value={formik.values.email} className={`${style.input}`} placeholder='Email' onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.email && formik.touched.email ? <p className='text-danger py-2 text-start'>{formik.errors.email}</p> : null}
            <label className={`${style.label}`}>Email</label>
          </div>

          <div className={`${style.name}`}>
            <input type="password" id='password' name='password' value={formik.values.password} className={`${style.input} `} placeholder='Password' onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.password && formik.touched.password ? <p className='text-danger py-2 text-start'>{formik.errors.password}</p> : null}
            <label className={`${style.label}`}>Password</label>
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

          <div className="text-center mt-2">
            <button className={`${style.submitBtn}`} type='button' disabled={loading} onClick={quickLogin}>
              Quick Login (Admin)
            </button>
          </div>

        </form>

        <p className='text-secondary pt-3'>Create new account <Link to={'/register'} className={`${style.login}`}>Register</Link></p>
      </div>
    </section>
  </>
}
