import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from './components/Card'

const App = () => {

  //holds the arr with objects from setUserData()
  const [userData, setUserData] = useState([])

  // pages from api
  const [index, setIndex] = useState(1)


  const getData = async () => {
    try {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)

      setUserData(response.data)
      console.log(response.data, "response")

    } catch (error) {
      console.log(error.message)
    }
  }
  useEffect(() => {
    getData()
  }, [index])

  let printUserData = <h1 className='text-gray-500 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h1>

  if (userData.length > 0) {
    printUserData = userData.map((obj, idx) => {

      return <div key={idx}>
        <Card obj={obj} />
      </div>
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white '>
      <h1 className='fixed text-6xl'> {index}</h1>
      {/* <button onClick={getData} className='bg-green-600 active:scale-95 text-white px-5 py-2 rounded mb-3 '>get data</button> */}
      <div className='flex flex-wrap gap-3 py-2 h-[82%]'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-4 gap-6'>
        <button onClick={() => {

          if (index > 1) {
            setIndex(index - 1)
            setUserData([])

          }

        }}  style={{opacity:index==1 ? 0.5:1}} 
        className='bg-amber-600 text-black rounded cursor-pointer active:scale-98 px-4 font-semi'>next</button>
        <h4>Page: {index}</h4>
        <button onClick={() => {
          setIndex(index + 1)
          setUserData([])


        }} className='bg-amber-600 text-black rounded cursor-pointer active:scale-98 px-4 font-semi'>prev</button>
      </div>
    </div>

  )
}

export default App