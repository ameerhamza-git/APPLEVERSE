import React, { useEffect } from "react";

import './home.css';
import './settingBox.css';
import { popup, popupTv } from "./settings";
import AppleTv from './AppleTv';
import Music from "./Music";

export default function Home() {
  useEffect(() => {
    // Your custom hooks or setup if needed
  }, []);

  return (
    <div>
      <section className='homeContainer'>
        <div className='outerRow'>
          <div className='appIcon' id='appleTv' onClick={popupTv}><p className='appTitle'>Tv</p></div>
          <div className='appIcon' id='music'><p className='appTitle'>Music</p></div>
          <div className='appIcon' id='mindFulness'><p className='appTitle'>Mindfulness</p></div>
          <div className='appIcon' id='settings' onClick={popup}><p className='appTitle'>Settings</p></div>
        </div>
        <div className='middleRow'>
          <div className='appIcon' id='freeForm'><p className='appTitle'>Freeform</p></div>
          <div className='appIcon' id='safari'><p className='appTitle'>Safari</p></div>
          <div className='appIcon' id='gallery'><p className='appTitle'>Photos</p></div>
          <div className='appIcon' id='notes'><p className='appTitle'>Notes</p></div>
          <div className='appIcon' id='appStore'><p className='appTitle'>App store</p></div>
        </div>
        <div className='outerRow'>
          <div className='appIcon' id='mail'><p className='appTitle'>Mail</p></div>
          <div className='appIcon' id='messages'><p className='appTitle'>Messages</p></div>
          <div className='appIcon' id='keyNotes'><p className='appTitle'>Keynote</p></div>
          <div className='appIcon' id='otherApps'><p className='appTitle'>Vision</p></div>
        </div>
      </section>

      {/* App Store Box */}
      
      {/* Sign-in Form Box */}
      <div id="formBox">
        <div className="container-form">
          <div className="heading-form">Sign In</div>
          <form className="form">
            <input required className="input" type="email" name="email" id="email" placeholder="E-mail" />
            <input required className="input" type="password" name="password" id="password" placeholder="Password" />
            <span className="forgot-password">
              <a href="#">Forgot Password ?</a>
            </span>
            <input className="login-button" type="submit" value="Sign In" />
          </form>
          <div className="social-account-container">
            <span className="title">Or Sign in with</span>
            <div className="social-accounts">
              <button className="social-button google"><svg className="svg" xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 488 512"><path d="..." /></svg></button>
              <button className="social-button apple"><svg className="svg" xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 384 512"><path d="..." /></svg></button>
              <button className="social-button twitter"><svg className="svg" xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512"><path d="..." /></svg></button>
            </div>
          </div>
          <span className="agreement"><a href="#">Learn user licence agreement</a></span>
        </div>
      </div>

      {/* Settings Box */}
      <div id='settingBox'>
        <input className='settingInput' />
        <input id="switch" type="checkbox" />
        <div className="app">
          <div className="body">
            <div className="phone">
              <div className="menu">
                <div className="time">4:20</div>
                <div className="icons">
                  <div className="network"></div>
                  <div className="battery"></div>
                </div>
              </div>
              <div className="content">
                <div className="circle">
                  <div className="crescent"></div>
                </div>
                <label htmlFor="switch">
                  <div className="toggle"></div>
                  <div className="names">
                    <p className="light">Light</p>
                    <p className="dark">Dark</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Music Box */}
      <div id="musicBox">
        <div className="main">
          <div className="currentplaying">
            <svg viewBox="0 0 640 512" height="1em" xmlns="http://www.w3.org/2000/svg" fill="#ff8800" className="soundcloud">
              <path d="..." />
            </svg>
            <p className="heading1">Currently Playing</p>
          </div>

          {/* Example Song Loaders */}
          <div className="loader">
            <div className="song">
              <p className="name">Time in a Bottle</p>
              <p className="artist">Jim Corce</p>
            </div>
            <div className="albumcover"></div>
            <div className="loading">
              <div className="load"></div><div className="load"></div><div className="load"></div><div className="load"></div>
            </div>
          </div>

          <div className="loader">
            <div className="song">
              <p className="name">My Way</p>
              <p className="artist">Frank Sinatra</p>
            </div>
            <div className="albumcover"></div>
            <div className="play"></div>
          </div>

          <div className="loader">
            <div className="song">
              <p className="name">Lemon Tree</p>
              <p className="artist">Fools Garden</p>
            </div>
            <div className="albumcover"></div>
            <div className="play"></div>
          </div>
        </div>
      </div>

     {/* ////////////// */}
     <div id="weatherBox">
      <p>Outer Hebrides</p>
      <p>H:24 L:6 6:01</p>
      <p>12</p><p>C</p>
     <div id="weatherBoxContainer">
       <div className="weatherBoxItem"><div className="weatherSpan"><img className="weatherIcon" src="https://cdn-icons-png.flaticon.com/128/481/481476.png"/><p className="whur">Wind</p></div><p className="weatherPts">5 km/h</p></div>
       <div className="weatherBoxItem"><div className="weatherSpan"><img className="weatherIcon" src="https://cdn-icons-png.flaticon.com/128/13873/13873578.png"/><p className="whur">Humidity</p></div><p className="weatherPts"> 75-85%</p></div>
       <div className="weatherBoxItem"><div className="weatherSpan"><img className="weatherIcon" src="https://cdn-icons-png.flaticon.com/128/66/66275.png"/><p className="whur">UV Index</p></div><p className="weatherPts">0 </p></div>
       <div className="weatherBoxItem"><div className="weatherSpan"><img className="weatherIcon" src="https://cdn-icons-png.flaticon.com/128/8907/8907538.png"/><p className="whur">Rain</p></div><p className="weatherPts">20%</p></div>
     </div>
     <p id="p10">This scene hh hh hh kjj scaptures the calm khsadjkh asahdjksakjsahdjksah d shs kjsd kjsdk kjh kjhjkh sakjdhkjsa  sdkj asjkdha  hhhs.

     </p>
    </div>
    <div id="appStoreBox">
      <div id="reactswitch">
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
         <div className="apps"></div>
    </div>
    </div>
      <div id="appletv">
      <AppleTv/>
      </div>
    
    </div>
  );
}
