import React, { useState } from 'react'
import { IoIosEye, IoIosEyeOff } from 'react-icons/io'



const App = () => {

  const [showpass, setShowpass] = useState(false)


  return (
    <>
      
      <div className='w-full h-screen bg-green-200 flex justify-center items-center'>
        <div className='relative'>
          <input type={showpass ? "text" : "password"} className='w-[400px] p-2.5 outline-none border-none placeholder:text-green-600 bg-gray-50 text-lg' placeholder='Enter your Password'/>

          {
            showpass ?
            <button onClick={()=> setShowpass(!showpass)} className='absolute top-[50%] translate-y-[-50%] right-1'><IoIosEye /></button>
            :
            <button onClick={()=> setShowpass(!showpass)} className='absolute top-[50%] translate-y-[-50%] right-1'><IoIosEyeOff /></button> 
          }

          
        </div>
      </div>

    </>
  )
}

export default App
