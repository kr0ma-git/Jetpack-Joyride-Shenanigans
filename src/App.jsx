import React, { useState } from 'react'
import { useEffect } from 'react'
import { useRef } from 'react'
import kanyeVideo from './assets/Kwjj2_CompressedNoAudio.mp4'
import kanyePhoto from './assets/kanyeartwork.jpg'
import kanyeAudio from './assets/kwjj_theme.mp3'

const App = () => {
  const [toggleKanye, setToggleKanye] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (toggleKanye && audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, [toggleKanye]);

  return (
    <div className="container">
      {!toggleKanye ? (
        <div className='text-container' onClick={() => setToggleKanye(true)}>CLICK FOR JETPACK JOYRIDE</div>
      ) : (
        <div className='container-for-video-container'>
          <div className='meme-text top-text'>YE JETPACK JOYRIDE</div>
          <video src={kanyeVideo} autoPlay loop playsInline preload="metadata" poster={kanyePhoto}></video>
          <audio src={kanyeAudio} ref={audioRef} autoPlay loop></audio>
          <div className='meme-text bottom-text'>YE JETPACK JOYRIDE</div>
        </div>
      )}
    </div>
  )
}

export default App