import React, { useContext } from 'react'
import style from './SideNav.module.css'
import noteIcon from './../../assets/animatedIcons/noteIcon.json';
import logoutIcon from './../../assets/animatedIcons/logout.json';
import Lottie from 'lottie-react'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../../context/UserContext.jsx';

export default function SideNav() {

  const navigate = useNavigate();
  const { theme, toggleTheme, setUserToken } = useContext(UserContext);

  function logout() {
    localStorage.removeItem("userToken");
    setUserToken(null);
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

      <button type="button" className={`${style.themeToggle} mb-3`} onClick={toggleTheme}>
        <span><i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i></span>
        <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
      </button>

      <ul className={`${style.navList} list-unstyled`}>
        <li className={`${style.navItem}`}>
          <Link className={`${style.addingNotesBtn} text-decoration-none`} to={'add'}>
            <span><i className="fa-solid fa-arrow-up-right-from-square"></i></span>
            <h2 className='h4'>Adding Notes</h2>
          </Link>
        </li>
        <li className={`${style.navItem}`}>
          <Link className={`${style.yourNotes} text-decoration-none`} to={'/'}>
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
