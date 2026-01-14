import React from 'react'
import './UIstyle.css';
import './sidebar.css';
import mountain from './assets/mountain.png'

export default function Music() {
  return (
    
    <div className="mainContainer-music">
      <div className="sideNav">
        <h3>Discover</h3>
        <div className="rightHem">
          <div className="grpArtist">
            <div style={{ position: "relative", right: "rem" }}><b>Artist</b></div>

            <div className="drpItems">
              <div className="svgIcon" style={{ backgroundImage: "url('https://cdn-icons-png.flaticon.com/128/615/615430.png')" }}></div>
              <span>Popular</span>
            </div>

            <div className="drpItems">
              <div className="svgIcon" style={{ backgroundImage: "url('https://cdn-icons-png.flaticon.com/128/6481/6481584.png')" }}></div>
              <span>Discography</span>
            </div>

            <div className="drpItems">
              <div className="svgIcon" style={{ backgroundImage: "url('https://cdn-icons-png.flaticon.com/128/4505/4505288.png')" }}></div>
              <span>Featuring Sia</span>
            </div>

            <div className="drpItems">
              <div className="svgIcon" style={{ backgroundImage: "url('https://cdn-icons-png.flaticon.com/128/2961/2961545.png')" }}></div>
              <span>Fans also like</span>
            </div>

            <div className="drpItems">
              <div className="svgIcon" style={{ backgroundImage: "url('https://cdn-icons-png.flaticon.com/128/12326/12326780.png')" }}></div>
              <span>Appears on</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div id="rightHem">
        <div id="paginationBar">
          <div className="navBtnGroup">
            <div className="navBtn"> <img src="https://cdn-icons-png.flaticon.com/128/2985/2985161.png"  style={{ height: "1rem", filter: "invert()"}} alt=''/></div>
            <div className="navBtn"><img src="https://cdn-icons-png.flaticon.com/128/2985/2985179.png" style={{ height: "1rem", filter: "invert()"}} alt=''/></div>
          </div>
          <div className="userId">
            <img
              src="https://cdn-icons-png.flaticon.com/128/266/266134.png"
              style={{ height: "0.6rem", width: "0.6rem", marginRight: "0.2rem", filter: "invert()"}}
              alt=""
            />
            Jhon doe
          </div>
        </div>

        <div className="profileBar">
          <div id="artistStats">
            <div className='artistName'>
            <span>
              <img id="verified" src="https://cdn-icons-png.flaticon.com/128/15050/15050690.png" alt="" />
              Verified artist
            </span>
            <h2>Sia</h2>
            <span>42,337,113 monthly listeners</span>
            </div>
            <img
              src={mountain}
              id="mount"
              alt=""
            />
          </div>
        </div>

        <div className="Bar1">
          <div className="grp">
            <div className="playBtn">
              <img
                src=""
                style={{ height: ".4rem", width: ".4rem", marginRight: ".3rem" }}
                alt=""
              />
              Play
            </div>
            <div className="followBtn">Follow</div>
          </div>
          <div className="grp">
            <span style={{ marginRight: "1rem" }}>Go to artist radio</span>
            <span style={{ marginRight: ".4rem" }}>Share</span>
          </div>
        </div>

        <div id="popularSec">
          {/* Song 1 */}
          <div className="songBar">
            <div className="grpSongLeft">
              <span>1</span>
              <div
                className="posterImg"
                style={{ backgroundImage: "url('https://i.scdn.co/image/ab67616d0000b273fc36b265066a58e205ecbd5c')" }}
              ></div>
              <span className="songName">Unstoppable</span>
            </div>

            <div className="grpSongRight">
              <span>978,564,782</span>
              <span>3:38</span>
              <div className="likeBtn"></div>
            </div>
          </div>

          {/* Song 2 */}
          <div className="songBar">
            <div className="grpSongLeft">
              <span>2</span>
              <div
                className="posterImg"
                style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/en/f/f3/Dusk_Till_Dawn_Zayn_Malik.jpg')" }}
              ></div>
              <span className="songName">Dusk Till Dawn (feat Sia) - Radio Edit</span>
            </div>

            <div className="grpSongRight">
              <span>12,978,564,782</span>
              <span>3:38</span>
              <div className="likeBtn"></div>
            </div>
          </div>

          {/* Song 3 */}
          <div className="songBar">
            <div className="grpSongLeft">
              <span>3</span>
              <div
                className="posterImg"
                style={{ backgroundImage: "url('https://i.scdn.co/image/ab67616d0000b2735d199c9f6e6562aafa5aa357')" }}
              ></div>
              <span className="songName">Chandelier</span>
            </div>

            <div className="grpSongRight">
              <span>1,978,564,782</span>
              <span>3:38</span>
              <div className="likeBtn"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


