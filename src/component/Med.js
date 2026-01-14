import React from 'react'
import "./medVR.css";
import "./graphStyle.css";
import './leftHem.css';
import './rightHem.css';
import mainorgan from './assets/mainorgan.png';


export default function Med() {
  return (
    <div className="mainContainer">
      {/* LEFT SECTION */}
      <section className="leftHem">
        <div className="toggleMenu">
          <div className="toggleOpt">Diagnose</div>
          <div className="toggleOpt">My Heart</div>
        </div>

        <div className="sideMenu">
          <div className="logo"></div>

          <div style={{ display: "flex", flexDirection: "column", gap: ".2rem", marginTop: "4rem" }}>
            {[
              "https://cdn-icons-png.flaticon.com/128/11227/11227232.png",
              "https://cdn-icons-png.flaticon.com/128/9446/9446964.png",
              "https://cdn-icons-png.flaticon.com/128/2258/2258853.png",
              "https://cdn-icons-png.flaticon.com/128/1144/1144760.png",
              "https://cdn-icons-png.flaticon.com/128/17821/17821829.png"
            ].map((src, index) => (
              <div className="sideOpts" key={index}>
                <img src={src} style={{ height: "13px", filter: "invert()" }} alt="icon" />
              </div>
            ))}
          </div>

          <div className="sideOpts">
            <img src="https://cdn-icons-png.flaticon.com/128/2529/2529508.png" style={{ height: "13px", filter: "invert()" }} alt="exit" />
          </div>
        </div>

        <span className="heading">
          Overview <br /> Conditions
        </span>

        <div className="organContainer">
          <img id="mainOrgan" src={mainorgan} alt="organ" />
          <div className="organRead">
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <img src="https://cdn-icons-png.flaticon.com/128/2077/2077502.png" style={{ height: "9px", filter: "invert()", marginTop: ".19rem" }} alt="heart" />
              <div style={{ lineHeight: "5px" }}>
                <span style={{ fontSize: "6px" }}>Heart Rate</span><br />
                <span style={{ fontSize: "8px" }}>120 bpm</span>
              </div>
              <canvas id="heartwaveOrgan"></canvas>
            </div>
            {[1, 2, 3, 4].map(dot => (
              <div className="pulsatingDot" id={`dot${dot}`} key={dot}>
                <div className="pulsatingDot2"></div>
              </div>
            ))}
          </div>
          <div className="backCircle">
            <div className="backCircle2"></div>
          </div>
        </div>
      </section>

      {/* RIGHT SECTION */}
      <section className="rightHem">
        <div className="containerNav">
          <div className="containerSearchBar">
            <span style={{ fontSize: "8px" }}>Search...</span>
            <img src="https://cdn-icons-png.flaticon.com/128/9479/9479251.png" style={{ height: "10px", filter: "invert()" }} alt="search" />
          </div>

          <div className="btnGrp">
            <div className="btn" style={{ backgroundColor: "#0D3AE7" }}>
              <img src="https://cdn-icons-png.flaticon.com/128/159/159832.png" style={{ height: "13px", filter: "invert()" }} alt="btn1" />
            </div>
            <div className="btn">
              <img src="https://cdn-icons-png.flaticon.com/128/10419/10419394.png" style={{ height: "13px", filter: "invert()" }} alt="btn2" />
            </div>
            <div className="btn">
              <img src="https://cdn-icons-png.flaticon.com/128/3135/3135715.png" style={{ height: "28px" }} alt="profile" />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", boxSizing: "border-box" }}>
          <span className="sectionHeading">
            <div className="bluedot"></div>My Heart Condition
          </span>

          <div className="MyHeartCondition">
            {/* Reading Panels */}
            {[
              { id: "candleGraph", icon: "https://cdn-icons-png.flaticon.com/128/3093/3093283.png", label: "Blood Status", value: "116/70", split: ["116", "/70"] },
              { id: "ecgCanvas", icon: "https://cdn-icons-png.flaticon.com/128/535/535285.png", label: "Heart Rate", value: "120 bpm", split: ["120", "bpm"], color: "#0D3AE7" },
              { id: "waveCanvas", icon: "https://cdn-icons-png.flaticon.com/128/7131/7131854.png", label: "Blood Count", value: "80-90", split: ["80", "/90"] },
              { id: "edgeCanvas", icon: "https://cdn-icons-png.flaticon.com/128/54/54637.png", label: "Glucose Level", value: "230/ml", split: ["230", "/ml"] }
            ].map((reading, index) => (
              <div className="readingScreen" key={index}>
                <canvas id={reading.id}></canvas>
                <div className="readingCount">
                  <img src={reading.icon} style={{ height: "10px", filter: "invert()" }} alt="stat" />
                  <div style={{ lineHeight: "8px" }}>
                    <span className="readingFont">{reading.label}</span><br />
                    <span className="readingFont2">{reading.value}</span>
                  </div>
                </div>
                <div className="counting" style={{ backgroundColor: reading.color || "transparent" }}>
                  <span style={{ fontSize: "8px" }}>{reading.split[0]}</span><br />
                  <span style={{ fontSize: "6px" }}>{reading.split[1]}</span>
                </div>
              </div>
            ))}
          </div>

          <span className="sectionHeading" style={{ marginLeft: "12rem" }}>
            <div className="bluedot"></div>My Schedule
          </span>

          <div className="MySchedule">
            <div className="dateSchedule">
              <img src="https://cdn-icons-png.flaticon.com/128/2782/2782901.png" style={{ height: "10px", filter: "invert()" }} alt="calendar" />
              <div style={{ lineHeight: "10px" }}>
                <span style={{ fontSize: "7px" }}>Next Checkup</span><br />
                <span style={{ fontSize: "8px" }}>Fri, 24 Mar</span>
              </div>
            </div>

            <div className="dateToggle">
              <div className="dateBtn">
                <img src="https://cdn-icons-png.flaticon.com/128/271/271218.png" style={{ height: "7px", filter: "invert()" }} alt="prev" />
              </div>
              <span style={{ fontSize: "6px" }}>20-March-23</span>
              <div className="dateBtn">
                <img src="https://cdn-icons-png.flaticon.com/128/271/271226.png" style={{ height: "7px", filter: "invert()" }} alt="next" />
              </div>
            </div>

            <div style={{ width: "95%", display: "flex", flexDirection: "column", justifyContent: "center", marginTop: "1rem", gap: ".1rem" }}>
              {[
                { name: "Dr. Hanzer Jon", img: "https://img.freepik.com/free-photo/portrait-candid-male-doctor_329181-611.jpg?semt=ais_hybrid&w=740", size: "22px" },
                { name: "Dr. Steve Alex", img: "https://as1.ftcdn.net/jpg/02/98/18/02/1000_F_298180242_Llf0dK7UaycXV8dYV4mTMEzA9tA3vK36.jpg", size: "23px" },
                { name: "Dr. Johan Fraz", img: "https://thumbs.dreamstime.com/b/confident-doctor-over-white-background-portrait-male-standing-vertical-shot-39366393.jpg", size: "22px" }
              ].map((doc, idx) => (
                <div className="docProfile" key={idx}>
                  <div className="docPic" style={{ backgroundImage: `url('${doc.img}')`, backgroundSize: doc.size }}></div>
                  <span className="docName">{doc.name}</span>
                </div>
              ))}
            </div>

            <div className="consultNowBtn" style={{ backgroundColor: "#0D3AE7" }}>
              <span style={{ fontSize: "7.5px" }}>Consult Now</span>
              <img src="https://cdn-icons-png.flaticon.com/128/18980/18980501.png" style={{ height: "12px", filter: "invert()" }} alt="consult" />
            </div>
          </div>
        </div>

        <span className="sectionHeading">
          <div className="bluedot"></div>My Body Condition
        </span>

        <div id="organBtnGrp">
          <div className="organBtn">
            <img src="https://cdn-icons-png.flaticon.com/128/271/271218.png" style={{ height: "7px", filter: "invert()" }} alt="prev" />
          </div>
          <div className="organBtn">
            <img src="https://cdn-icons-png.flaticon.com/128/271/271226.png" style={{ height: "7px", filter: "invert()" }} alt="next" />
          </div>
        </div>

        <div className="MyBodyCondition">
          <div className="organ" id="liver"></div>
          <div className="organ" id="heart"></div>
          <div className="organ"></div>
          <div className="organ"></div>
          <div className="organ"></div>
        </div>
      </section>
    </div>
  );
}

