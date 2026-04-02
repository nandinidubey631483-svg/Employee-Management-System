import React from 'react'
import { setLocalStorage } from '../../utils/localStorage'
//import { useState } from 'react'

const Header = (props) => {
  // const [username,setUsername] = useState('')
  // if(!data){
  //   setUsername("Admin")
  // }
  // else{
  //   setUsername(data.firstname)
  // }
  const logOutUser = () => {
    localStorage.setItem("loggedInUser",'')
    props.changeUser('')
    
  }
  return (
    <div className="flex items-end justify-between">
    <h1 className="text-2xl" >Hello <br /> <span className='text-3xl font-semibold'>username✋</span> </h1>
    <button className='bg-red-600 text-lg font-medium Swhite px-5 py-2 rounded-sm' onClick={logOutUser}>
      Log Out
    </button>
    </div>
    
  )
}

export default Header