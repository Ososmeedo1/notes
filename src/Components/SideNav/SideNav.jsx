import React from 'react'
import style from './SideNav.module.css'
import noteIcon from './../../assets/animatedIcons/noteIcon.json';
import logoutIcon from './../../assets/animatedIcons/logout.json';
import Lottie from 'lottie-react'
import { Link, useNavigate } from 'react-router-dom'

export default function SideNav() {

  const navigate = useNavigate();

  function logout () {
    localStorage.removeItem("userToken");
    navigate('/login');
  }

  return <>
    <nav className={`${style.nav}`}>
      <div className="nav-title d-flex align-items-center border-bottom pb-3 mb-3">
        <div className={`${style.logo}`}>
        <Lottie className={`${style.Icon}`} animationData={noteIcon} />
        </div>
        <h1 className='h3 pt-2 ps-3 fw-semibold'>Notes</h1>
      </div>

      <ul className='list-unstyled'>
        <li className={`${style.navItem}`}>
          <Link className={`${style.addingNotesBtn} text-decoration-none`} to={'add'}>
            <span><i className="fa-solid fa-arrow-up-right-from-square"></i></span>
            <h2 className='h4'>Adding Notes</h2>
          </Link>
        </li>
        <li className={`${style.navItem} mt-3 p-2 px-3`}>
          <Link className={`${style.yourNotes} text-black text-decoration-none`} to={'/'}>
            <h2 className='h4'>Your Notes</h2>
          </Link>
        </li>
        <li className={`${style.navItem}`}>
          <div className='text-decoration-none d-flex align-items-center cursor' onClick={logout}>
            <Lottie className={`${style.Icon}`} animationData={logoutIcon} />
            <p className={`${style.notes} mt-3`}>Logout</p>
          </div>
        </li>
      </ul>


    </nav>
  </>
}
