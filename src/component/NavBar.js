import React from 'react'
import './searchBar.css';
import {
  Link
} from "react-router-dom";


export default function NavBar() {
  return (
    <div>
      <div className="searchBar">
      <div className="searchBtnGrp">
        <div className="searchBtns">
          <img
            className="icon invert"
            src="https://cdn-icons-png.flaticon.com/128/17681/17681923.png"
            alt=""
          />
        </div>
        <div className="searchBtns">
          <img
            className="icon invert"
            src="https://cdn-icons-png.flaticon.com/128/2722/2722991.png"
            alt=""
          />
        </div>
        <div className="searchBtns">
          <img
            className="icon invert"
            src="https://cdn-icons-png.flaticon.com/128/2989/2989988.png"
            alt=""
          />
        </div>
      </div>

      <div className="searchArea">
        <img
          src="https://cdn-icons-png.flaticon.com/128/14094/14094627.png"
          alt=""
          style={{ height: "15px"}}
          className='invert'
        />
        <div className="urlText">
          <img
            src="https://cdn-icons-png.flaticon.com/128/7216/7216126.png"
            alt=""
            style={{ height: "12px"}}
            className='invert'
          />
          <input className="urlInput" type="text" placeholder="www.apple.com" />
        </div>
        <img
          src="https://cdn-icons-png.flaticon.com/128/665/665909.png"
          alt=" hhh"
          style={{ height: "12px"}}
          className='invert'
        />
      </div>

      <div className="searchBtnGrp">
        <div className="searchBtns">
          <Link to="/Home"><img
            className="icon"
            src="https://cdn-icons-png.flaticon.com/128/9045/9045107.png"
            alt=""
          /></Link> 
        </div>
        <div className="searchBtns">
          <Link to="/Gallery"> <img
            className="icon"
            src="https://cdn-icons-png.flaticon.com/128/16566/16566085.png"
            alt=""
          /></Link>
        </div>
        <div className="searchBtns">
           <Link to="/Music"><img
            className="icon"
            src="https://cdn-icons-png.flaticon.com/128/7566/7566380.png"
            alt=""
          /></Link>
        </div>
        <div className="searchBtns">
           <Link to="/Med"><img
            className="icon"
            src="https://cdn-icons-png.flaticon.com/128/831/831310.png"
            alt=""
          /></Link>
        </div>
      </div>
    </div>
    </div>
  )
}
