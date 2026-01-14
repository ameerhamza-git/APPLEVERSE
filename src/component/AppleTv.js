import React from 'react'
import './appleTv.css'

export default function AppleTv() {
  return (
    <div>
      <div id='appleTvContainer'>
        <div id='tvTopBar'>
           <div id='tvSearchBar'>
             <img src='https://cdn-icons-png.flaticon.com/128/2801/2801881.png' alt=''/>
             <input placeholder='Search movies'></input>
           </div>
           <div id='navBar'>
            <div className='navBarItem'>Movies</div>
            <div className='navBarItem'>TV Series</div>
            <div className='navBarItem'>Comedy</div>
            <div className='navBarItem'>Action</div>
            <div className='navBarItem'>More</div>
           </div>
           <div id='notificationBtn'><img src='https://cdn-icons-png.flaticon.com/128/2529/2529521.png' alt=''/></div>
           <div id='loginBtn'>
            <div id='loginProfile'></div>
            <div>Henry Smith</div>
            <div>@henrysmith_345</div>
            <img src='https://cdn-icons-png.flaticon.com/128/32/32195.png' alt=''/>
           </div>
        </div>
        <div id='tvSideBar'>
         
           <div id='mostPop'>
             <p>Most Popular</p>
            <div id='mostPopMovieContainer'>
             <div className='mostPopMovie' style={{backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMhOv_D7nSRLIaWW6HUMur8gqY8KlL6e3AWw&s)'}}>
                <span>Money Heist</span>
                <span>Unapacked Mystry Drama</span>
                <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
              </div>
              <div className='mostPopMovie' style={{backgroundImage:'url(https://musicart.xboxlive.com/7/86ac6200-0000-0000-0000-000000000002/504/image.jpg)'}}>
                <span>Riverdale</span>
                <span>Unapacked Drama</span>
                <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
              </div>
              <div className='mostPopMovie' style={{backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDykVT4-k1UIVSBBeE87YZFd33GjlvdOXyuQ&s)'}}>
                <span>Riverdale</span>
                <span>Unapacked Drama</span>
                <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
              </div>
              <div className='mostPopMovie' style={{backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr4BylitIm5-ql5_ynUDtfue5cf9NkSw047w&s)'}}>
                <span>Riverdale</span>
                <span>Unapacked Drama</span>
                <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
              </div>
               <div className='mostPopMovie' style={{backgroundImage:'url(https://hityaflopmovieworld.com/wp-content/uploads/2020/07/Dark_review.jpg)'}}>
                <span>Riverdale</span>
                <span>Unapacked Drama</span>
                <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
              </div>
               <div className='mostPopMovie' style={{backgroundImage:'url(https://m.media-amazon.com/images/S/pv-target-images/843a094fe31c8317a46180f66351693a706f41d99440496be49b8ca036846729.jpg)'}}>
                <span>Riverdale</span>
                <span>Unapacked Drama</span>
                <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
              </div>
               <div className='mostPopMovie' style={{backgroundImage:'url(https://www.acmodasi.in/amdb/images/movie/o/o/the-girl-on-the-train-2016-86294.jpg)'}}>
                <span>Riverdale</span>
                <span>Unapacked Drama</span>
                <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
              </div>
              </div>
              </div>
          
           <div id='recentWatch'>
            <p>Recent Watching</p>
               <div id='recentWatchMovieContainer'>
                <div className='recentWatchList'>
                  <div className='movieBox' style={{backgroundImage:'url(https://m.media-amazon.com/images/M/MV5BNThjYzQ3ZjYtM2I0ZC00OGNjLTlmNGItYjE3ZWI5MWIyMWYyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg)'}}></div>
                  <div className='movieBoxName'>
                    <span>13 Reasons Why</span>
                    <span>Episode 3</span>
                  </div>
                  <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
                </div>
                 <div className='recentWatchList'>
                  <div className='movieBox' style={{backgroundImage:'url(https://images-cdn.ubuy.co.in/67f7608ee7940e8a570b5659-posters-millie-bobby-brown-stranger.jpg)'}}></div>
                  <div className='movieBoxName'>
                    <span>13 Reasons Why</span>
                    <span>Episode 3</span>
                  </div>
                  <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
                </div>
                 <div className='recentWatchList'>
                  <div className='movieBox' style={{backgroundImage:'url(https://m.media-amazon.com/images/I/91RcukUwCFL._UF1000,1000_QL80_.jpg)'}}></div>
                  <div className='movieBoxName'>
                    <span>13 Reasons Why</span>
                    <span>Episode 3</span>
                  </div>
                  <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
                </div>
                 <div className='recentWatchList'>
                  <div className='movieBox' style={{backgroundImage:'url(https://m.media-amazon.com/images/I/51A7EGmxK-L.jpg)'}}></div>
                  <div className='movieBoxName'>
                    <span>13 Reasons Why</span>
                    <span>Episode 3</span>
                  </div>
                  <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
                </div>
                 <div className='recentWatchList'>
                  <div className='movieBox' style={{backgroundImage:'url(https://i.redd.it/b7ux95rczt551.jpg)'}}></div>
                  <div className='movieBoxName'>
                    <span>13 Reasons Why</span>
                    <span>Episode 3</span>
                  </div>
                  <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
                </div>
                 <div className='recentWatchList'>
                  <div className='movieBox' style={{backgroundImage:'url(https://m.media-amazon.com/images/M/MV5BYmI5N2ZhMmMtZThkYS00ZmYyLWI0NWItNWI4ZDg0MjVkOTczXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg)'}}></div>
                  <div className='movieBoxName'>
                    <span>13 Reasons Why</span>
                    <span>Episode 3</span>
                  </div>
                  <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
                </div>
                 <div className='recentWatchList'>
                  <div className='movieBox' style={{backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRulK5k3sP3sn1oq7nWojZFI8QOtqqL5_j_2g&s)'}}></div>
                  <div className='movieBoxName'>
                    <span>13 Reasons Why</span>
                    <span>Episode 3</span>
                  </div>
                  <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
                </div>
                 <div className='recentWatchList'>
                  <div className='movieBox' style={{backgroundImage:'url(https://m.media-amazon.com/images/I/91+GrGr5TWL._UF894,1000_QL80_.jpg)'}}></div>
                  <div className='movieBoxName'>
                    <span>13 Reasons Why</span>
                    <span>Episode 3</span>
                  </div>
                  <div className='playBtnMovie'><img src='https://cdn-icons-png.flaticon.com/128/9073/9073187.png'/></div>
                </div>
               </div>
            </div>
             </div>
         
        <div id='displayContainer' style={{backgroundImage:'url(https://images8.alphacoders.com/615/615238.jpg)'}}>
          <div id='movieGenreContainer'>
             <div className='genre'>Action</div>
             <div className='genre'>Animation</div>
          </div>
         
          <div id='movieTitle'>Fantastic Four</div>
           <div id='movieDesc'>The superhero team "Fantastic Four" featured in Marvel Comics publication has appeared in four live-action films since its inception.</div>
             <div className='watchnowBtn'><img src='https://cdn-icons-png.flaticon.com/128/27/27223.png' alt=''/>Watch Now</div>
             <div className='downloadBtn'><img src='https://cdn-icons-png.flaticon.com/128/724/724933.png' alt=''/>Download</div>
        </div>
        <div id='bottomBar0'>
        <p>You might like this originals</p>
        <div className='genre'>See all</div>
        </div>
        <div id='bottomBar'>
          
           <div className='suggestedMovie' style={{backgroundImage:'url(https://preview.redd.it/what-john-wick-opinion-will-have-you-like-this-v0-8qgf1uix5brb1.jpg?width=640&crop=smart&auto=webp&s=d64de4e74e2d2374dbd662ea5bca5e8f4630c6bb)'}}>
             <div className='genre'>Action</div>
             <span>John Wick</span>
           </div>
           <div className='suggestedMovie' style={{backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT397-lW2GnU8IzqDoODw-AS2mI2I8qI7pKVA&s)', backgroundPosition:'0rem -3rem'}}>
            <div className='genre'>Biography</div>
            <span>Oppenhiemer</span>
           </div>
           <div className='suggestedMovie' style={{backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVB-18ZmTwz4ZY6PIhrBo_m-24b4Fkqsj9mA&s)', backgroundPosition:'0rem -.5rem'}}>
            <div className='genre'>Sci-fi</div>
            <span>Spider Man 3</span>
           </div>
           <div className='suggestedMovie' style={{backgroundImage:'url(https://www.sonypictures.ca/sites/canada/files/2024-01/67951_HBO_en-US_BadBoys-2000x3000_1995_tileburnedin_1333x2000_thumbnail%20%281%29_0.jpg)', backgroundPosition:'0rem -2.6rem'}}>
            <div className='genre'>Comedy</div>
            <span>Bad Boys</span>
           </div>
            <div className='suggestedMovie' style={{backgroundImage:'url(https://m.media-amazon.com/images/I/81vRg6RVaFL.jpg)'}}>
            <div className='genre'>Comedy</div>
            <span>Bad Boys</span>
           </div>
            <div className='suggestedMovie' style={{backgroundImage:'url(https://creativereview.imgix.net/content/uploads/2024/12/AlienRomulus-scaled.jpg?auto=compress,format&q=60&w=729&h=1080)'}}>
            <div className='genre'>Comedy</div>
            <span>Bad Boys</span>
           </div>
            <div className='suggestedMovie' style={{backgroundImage:'url(https://d1csarkz8obe9u.cloudfront.net/posterpreviews/movie-poster-template-design-21a1c803fe4ff4b858de24f5c91ec57f_screen.jpg?ts=1636996180)'}}>
            <div className='genre'>Comedy</div>
            <span>Bad Boys</span>
           </div>
            <div className='suggestedMovie' style={{backgroundImage:'url(https://i0.wp.com/www.shutterstock.com/blog/wp-content/uploads/sites/5/2024/03/Stopmotion-poster.jpg?ssl=1)'}}>
            <div className='genre'>Comedy</div>
            <span>Bad Boys</span>
           </div>
        </div>
        </div>
      </div>
      
  )
}
