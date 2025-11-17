import React from 'react'
import { ArrowRight } from 'lucide-react';


const RightCardContent = (props) => {
  return (
    
     <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between '>
                <h1 className='bg-white rounded-full h-12 w-12 flex justify-center items-center text-2xl font-bold'>{props.id}</h1>
                <div>
                    <p style={{ textShadow: '0 2px 6px rgba(0,0,0,4.6)' }} className=' text-sm leading-normal text-white mb-2'>{props.description}</p>
                   <div className='flex justify-between' >
                     <button className='bg-blue-600 text-white rounded-full px-4 py-2 text-lg font-medium'>{props.tag}</button>
                    <button className='bg-blue-600 text-white rounded-full px-4 py-2 text-lg font-medium'> <ArrowRight /> </button>
                    </div>
                </div>
            </div>
  )
}

export default RightCardContent