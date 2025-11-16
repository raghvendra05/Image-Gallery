import React from 'react'

const Card = ({obj}) => {
  console.log(obj)
  return (
    <div>
      <a href={obj.url} target='-blank'>
        <div className='h-40 w-44 overflow-hidden bg-white rounded-xl '>
          <img className='h-full w-full object-cover m-auto' src={obj.download_url} alt="" />
        </div>
        <h2>{obj.author}</h2>
      </a>

    </div>
  )
}

export default Card