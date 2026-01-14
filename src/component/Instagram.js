import React from 'react'
import './instagram.css'

export default function Instagram() {
  return (
    <div>
      <div id='Instagram-container'>
        <div id='instaProfileBar'></div>
        <div id='instaFeedBar'>
            <div id='instaLogo'></div>
            <div id='storiesBar'>
               <div className='storyContainer'>
                 <div className='storyRing'>
                      <div className='storyDp'><img className='imgCenter' src='https://i.pinimg.com/originals/d0/f7/71/d0f771f8dbe04c35a03cd9a714287f1c.jpg' alt=''></img></div>
                 </div>
                 <div className='storyName'>ameeralhamza</div>
               </div>
               <div className='storyContainer'>
                 <div className='storyRing'>
                      <div className='storyDp'><img className='imgCenter' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU_9W4Jx5UNmqhK2tkpxPuKnKGokVnPCKeZg&s' alt=''></img></div>
                 </div>
                 <div className='storyName'>ameeralhamza</div>
               </div>
                <div className='storyContainer'>
                 <div className='storyRing'>
                      <div className='storyDp'><img className='imgCenter' src='https://i.pinimg.com/originals/d0/f7/71/d0f771f8dbe04c35a03cd9a714287f1c.jpg' alt=''></img></div>
                 </div>
                 <div className='storyName'>ameeralhamza</div>
               </div>
               <div className='storyContainer'>
                 <div className='storyRing'>
                      <div className='storyDp'><img className='imgCenter' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU_9W4Jx5UNmqhK2tkpxPuKnKGokVnPCKeZg&s' alt=''></img></div>
                 </div>
                 <div className='storyName'>ameeralhamza</div>
               </div>
                <div className='storyContainer'>
                 <div className='storyRing'>
                      <div className='storyDp'><img className='imgCenter' src='https://i.pinimg.com/originals/d0/f7/71/d0f771f8dbe04c35a03cd9a714287f1c.jpg' alt=''></img></div>
                 </div>
                 <div className='storyName'>ameeralhamza</div>
               </div>
               <div className='storyContainer'>
                 <div className='storyRing'>
                      <div className='storyDp'><img className='imgCenter' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU_9W4Jx5UNmqhK2tkpxPuKnKGokVnPCKeZg&s' alt=''></img></div>
                 </div>
                 <div className='storyName'>ameeralhamza</div>
               </div>
               
            </div>
            <div id='feedContainer'>
                <div className='post'>
                    <div className='accountInfo'>
                        <div className='postAccountDp'></div>
                        <p>ameeralhamza</p>
                        <div className='post3dots'></div>
                    </div>
                    <div className='mainPost'></div>
                    <div className='postFoot'>
                        <div className='actionBtnPost'>
                            <div className='lkcmsh'>
                                <div className='postIcon'><img src='https://cdn-icons-png.flaticon.com/128/1077/1077035.png' alt='' style={{height:'18px', marginTop:'1px'}}></img></div>
                                <div className='postIcon'><img src='https://cdn-icons-png.flaticon.com/128/5948/5948565.png' alt=''></img></div>
                                <div className='postIcon'><img src='https://cdn-icons-png.flaticon.com/128/2550/2550207.png' alt=''></img></div>
                            </div>
                            <div className='postIcon'><img src='https://cdn-icons-png.flaticon.com/128/5662/5662990.png' alt=''></img></div>
                        </div>
                        <div className='descPost'>
                            <p>983 Likes</p>
                            <p>skdhsak lksjdkljsd lksjkfljdklf kjs kaJHSJKAd kjakdfjklds flkjsklfdjsd....</p>
                            <p>View all 67 comments</p>
                        </div>
                        <div className='postCmnt'>
                            <div className='cmtProfileIcon'></div>
                            <input className='cmtInput' placeholder='add a new comment'></input>
                            <div className='reactionGrp'>
                                <div className='reactionBtn'><img src='https://cdn-icons-png.flaticon.com/128/4926/4926592.png' alt=''></img></div>
                                <div className='reactionBtn'><img src='https://cdn-icons-png.flaticon.com/128/4160/4160724.png' alt=''></img></div>
                                <div className='reactionBtn'><img src='https://cdn-icons-png.flaticon.com/128/1828/1828926.png' alt='' style={{filter:'invert()'}}></img></div>
                            </div>
                            <p className='postTime'>30 minutes ago</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id='instaDmBar'></div>
      </div>
    </div>
  )
}
