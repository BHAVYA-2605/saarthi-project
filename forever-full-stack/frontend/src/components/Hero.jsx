import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className='w-full border border-gray-400 overflow-hidden'>
      <video 
        className='w-full h-[260px] sm:h-[380px] md:h-[480px] object-cover object-[50%_25%]'
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={assets.hero_video} type="video/mp4" />
      </video>
    </div>
  )
}

export default Hero
