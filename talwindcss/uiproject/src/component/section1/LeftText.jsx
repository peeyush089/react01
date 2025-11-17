import React from 'react'

import { Camera, Search, Bell, Heart } from "lucide-react";
import HeroText from './HeroText.jsx'
import ArrowText from './ArrowText.jsx'



const LeftText = () => {
  return (
    <div className='h-full w-1/3 bg-white rounded-[50px]  flex-col justify-center '>
    
       <HeroText />
       <ArrowText />
         
    </div>
  )
}

export default LeftText