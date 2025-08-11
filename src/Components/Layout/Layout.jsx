import React from 'react'
import { Outlet } from 'react-router-dom'
import SideNav from '../SideNav/SideNav'
import style from './Layout.module.css'

export default function Layout() {

  return <>

    <div className={`${style.customLayout}`}>
      <div className="row">
        <div className={`${style.sideNav} col-md-2 col-sm-4`}>
          <div className={` mb-3`}>
            <SideNav/>
          </div>
        </div>
        <div className={`${style.content} col-md-10 col-sm-8`}>
          <div className="content">
            <Outlet></Outlet>
          </div>
        </div>
      </div>
    </div>



  </>


}
