import React from 'react'
import RightText from './RightText'
import LeftText from './LeftText'

const Page1Content = (props) => {
  return (
    <div className='pb-20 pt-10 flex justify-between gap-10 align-center h-[90vh] px-18'>
        <LeftText />
        <RightText user={props.user} />
    </div>
  )
}

export default Page1Content