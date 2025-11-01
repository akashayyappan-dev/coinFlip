import React from 'react'
import './Coin.css'
const Coin = ({coinText}) => {
  return (
    <div className='coin'>
        <p>{coinText}</p>
    </div>
  )
}

export default Coin