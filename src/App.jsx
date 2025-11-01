import React, { useState } from 'react'
import Coin from './components/Coin'

const App = () => {
  const [tail,setTail]=useState(0);
  const [head,setHead]=useState(0);
  const [currentResult,setCurrentResult]=useState("Heads");
  const flipCoin=()=>{
    const coinFaces=["Heads","Tail"];
    setCurrentResult(coinFaces[Math.floor(Math.random()*coinFaces.length)]);
    if(currentResult==="Heads"){
      setHead(prev=>prev+1);
    }
    else{
      setTail(prev=>prev+1);
    }
  }
  return (
    <div>
      <Coin coinText={currentResult}/>
      <button style={{
        padding:"4px 8px",
        cursor:"pointer"
      }} onClick={()=>{flipCoin()}}>Flip</button>
      <p>Heades : {head} Tails : {tail}</p>
    </div>
  )
}

export default App