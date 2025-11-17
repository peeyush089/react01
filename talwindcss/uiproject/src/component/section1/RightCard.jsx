import React from 'react'
import RightCardContent from './RightCardContent';



const RightCard = (props) => {
  return (
    <div className='h-full w-70  shrink-0 overflow-hidden relative bg-red-500 rounded-4xl'>
        <img className='h-full w-70 object-cover' src={props.image} alt=" placeholder" />
        <RightCardContent id={props.id} tag={props.tag} description={props.description} />
    </div>
   
  )
}

export default RightCard