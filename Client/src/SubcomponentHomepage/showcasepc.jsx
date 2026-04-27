import React from 'react'
import {Link} from 'react-router-dom'
const Showpc = () => {
  return (
    <main className='landing container'>
    <div className='main-text'>
        <h1>Get your fav</h1>
        <p>low price counting down</p>
      <div className='main-btn'>
        <button>Shop now</button>
        <button className='second-btn'> Add to cart</button>
      </div>

      <div className='link'>
        <p>Available on</p>
        <div className='icons'>
            <Link to="https://www.amazon.com" target='blank'>
                <img src="" alt="" />
            </Link>
            <Link to="https://www.flipkart.com" target='blank'>
                <img src="" alt="" />
            </Link>
        </div>
      </div>
    </div>
    <div className="main-image">
        <img src="https://images.unsplash.com/photo-1640955014216-75201056c829?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
    </div>
    </main>
  )
}

export default Showpc
