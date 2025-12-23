import React from 'react'

export default function Navbar() {
  return (
    <div className='sticky top-0 z-50 grid grid-cols-5 gap-5 p-5 text-center items-center backdrop-blur-md bg-[rgba(0,20,16,0.6)] rounded-b-2xl'>
        <div className='font-extralight text-sm text-white [text-shadow:0_0px_20px_rgb(110_231_183)] hover:scale-125 hover:font-bold  cursor-pointer transition-all duration-300'>
            <a href='/about' >About</a>
        </div>
        <div className='font-extralight text-sm text-white [text-shadow:0_0px_20px_rgb(110_231_183)] hover:scale-125 hover:font-bold cursor-pointer transition-all duration-300'>
            <a href='/exp' >Experience</a>
        </div>
        <div className='font-bold text-[20px] text-white [text-shadow:0_0px_20px_rgb(110_231_183)]'>
            <a>My Profile</a>
        </div>
        <div className='font-extralight text-sm text-white [text-shadow:0_0px_20px_rgb(110_231_183)] hover:scale-125 hover:font-bold cursor-pointer transition-all duration-300'>
            <a href='/projects' >Projects</a>
        </div>
        <div className='font-extralight text-sm text-white [text-shadow:0_0px_20px_rgb(110_231_183)] hover:scale-125 hover:font-bold cursor-pointer transition-all duration-300'>
            <a href='/contacts' >Contact</a>
        </div>
    </div>

  )
}
