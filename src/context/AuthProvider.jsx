/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'
import { useEffect } from 'react'
export const AuthContext = createContext()
//localStorage.clear()
const AuthProvider = ({children}) => {
  const [userData, setUserData] = useState(null)
  
  useEffect(() => {
    setLocalStorage()
    const {employee} = getLocalStorage()
     if (!userData) {
      setUserData(employee)
    
  }
  }, [])
  
 
  return (
    <div>
        <AuthContext.Provider value={[userData, setUserData]}>
         {children}
        </AuthContext.Provider>

        
    </div>
  )
}
export default AuthProvider 