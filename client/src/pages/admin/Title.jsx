import React from 'react'

const Title = ({text1, text2}) => {
  return (
    <div>
      {text1} <span className='underline text-primary'>
      {text2}</span>
    </div>
  )
}

export default Title