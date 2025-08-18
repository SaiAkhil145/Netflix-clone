import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search from '../../assets/search_icon.svg'
import bell from '../../assets/bell_icon.svg'
import profile from '../../assets/profile_img.png'
import caret from '../../assets/caret_icon.svg'
import { logOut } from '../../firebase'

const Navbar = () => {
  const navRef = useRef();

  const handleScroll = () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add('nav-dark');
      } else {
        navRef.current.classList.remove('nav-dark');
      }
    };
    useEffect(() => {
  window.addEventListener('scroll', handleScroll);
  
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}, []);


  return (
    <div className='navbar' ref={navRef}>
      <div className="navbar-left">
        <a href="/"><img src={logo} alt="Netflix Logo" /></a>
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search} alt="Search" className="icons" />
        <p>Children</p>
        <img src={bell} alt="Notifications" />
        <div className='navbar-profile'>
          <img src={profile} alt="Profile" className='profile' />
          <img src={caret} alt="Caret" />
          <div className='dropdown'>
            <p  onClick={()=>{logOut()}}>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
