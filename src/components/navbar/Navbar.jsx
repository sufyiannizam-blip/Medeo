import './navbar.css'
import React from 'react'
import imag from "../../assets/download.png"
import { ArrowUpRight } from 'lucide-react';

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
            <img src={imag} alt="" />
            <h2>Medeo</h2>
        </div>
        <div className="nav-text">
            <ul>
                <li>Features</li>
                <li>Help</li>
                <li>Pricing</li>
                <li>Rewards</li>
                <li>Download</li>
            </ul>
        </div>
        <div className='button'>
            <button className='btnn'>Discord</button>
            <button className='btn'>Login <div><ArrowUpRight size={17} /></div></button>
        </div>
      </nav>
    </>
  )
}

export default Navbar
