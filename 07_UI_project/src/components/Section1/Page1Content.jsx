import React from 'react'

import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page1Content = (props) => {
  return (
    <div className='py-10 px-16 flex gap-10 justify- items-center h-[90vh]'>
        <LeftContent />
        <RightContent users={props.users} />

    </div>
  )
}

export default Page1Content