import React from 'react'
import RightCard from './RightCard'

const RightText = (props) => {
  return (
    <div id='right' className='h-full overflow-x-auto p-6 w-2/3 rounded-4xl  flex flex-nowrap gap-10 '>
       {props.user.map(function(elem , idx){
        return <RightCard key={idx} image={elem.image} id={elem.id} tag={elem.tag} description={elem.description} user={props.user}  />
       })}
       
    </div> 
  )
}

export default RightText