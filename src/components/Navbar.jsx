import React from 'react'
import logo from '../assets/logo.png'
import dollar from '../assets/dollar.png'
const Navbar = ({availableBalance}) => {
  return (
    <div>
    <div class="navbar max-w-6xl mx-auto">
  <div class="flex-1">
    <a class=" text-xl">
        <img className='w-[60px] h-[60px]' src={logo} alt="" />
    </a>
  </div>
  <div class="flex items-center gap-1 justify-center">
  <span>{availableBalance}</span> 
  <span>Coin</span>
  <img src={dollar} alt="" />
  </div>
</div>


    </div>
  )
}

export default Navbar