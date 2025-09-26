import React, { useState } from 'react';
import './App.css';
function App() {
    const [count,setCount] = useState(0);
    const playSound = () => {
      const audio = new Audio('/bit-soundfx.mp3');
      audio.volume = 0.10; // 10% volume
      audio.play();

  
    }
    
  return (
    <body className="bg" background="/bg.webp">
      <img src="/clouds.webp" className="clouds" alt="clouds"/>
      <div className="container" style={{textAlign: 'center'}}>
        <div className="container2">
          <h1 className="count-value" style={{opacity:'60%'}}>{count}</h1>
        </div>
          <div className='border1'>
           <h1 className="txt">Counter</h1>
          </div>  
         <div className='spacer'>
          <button id="inc" onClick={() => {setCount(count + 1); playSound();}}>+</button>
          <button id="dec" onClick={() => {setCount(count - 1); playSound();}}>-</button>
          <button id="reset" onClick={() => {setCount(0); playSound();}}>Reset</button>
          <audio src="/Stardew Valley OST - Stardew Valley Overture.mp3" autoPlay loop />
         </div>
      </div>
    </body>
  );
}

export default App;
