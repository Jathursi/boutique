import React from 'react'
import Topbar from '../Topbar'
import About from './About'
import Footer from '../Footer'
import { Outlet } from 'react-router-dom'

function Mainweb() {
  return (
    <div className='mainweb'>
      <div className='header'>
        <Topbar />
      </div>
      <div className='content'>
        <Outlet />
      </div>
      <div className='footer'>
        <Footer />
      </div>
    </div>
  )
}

export default Mainweb