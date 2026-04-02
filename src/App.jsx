
import React from 'react'
import  Login from './components/auth/login'
import EmployeeDash from './components/Dashboard/employeeDash'
import AdminDash from './components/Dashboard/adminDash'
//import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { useEffect } from 'react'
import { useState } from 'react'
import { AuthContext } from './context/AuthProvider'
import { useContext } from 'react'

function App() {
  
  //setLocalStorage()
  const [user, setUser] = useState(null)
  const [loggedInUser, setLoggedInUser] = useState(null)  
  const [userData, setUserData] = useContext(AuthContext)
  
  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUser(userData.data)
    }
    
  
},[])
  
  


  const handleLogin = (email,password)=>{
    if(email == 'admin@example.com' && password == '123') {
       setUser("admin")
       localStorage.setItem('loggedInUser',JSON.stringify({role:'admin',data:employee}))
  }  
  else if(userData){
     
     const employee = userData.find((e)=> email== e.email && e.password == password)
      if(employee){
     setUser("employee")
     setLoggedInUser(employee)
      localStorage.setItem('loggedInUser',JSON.stringify({role:'employee'}))
      }
  }
  else{
    alert('Invalid credentials')
  }
}



  return (
  <>
  {!user ? <Login handleLogin={handleLogin}/> : " "} 
  
   {user=== 'admin'? <AdminDash changeUser={setUser} /> : (user == 'employee' ? <EmployeeDash data={loggedInUser} changeUser={setUser}  /> : null) }
  {/* <EmployeeDash/> */}
  {/* <AdminDash/> */}



  </>
  )
} 

export default App