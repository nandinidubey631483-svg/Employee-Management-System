 import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'
 
 const AdminDash = (props) => {
   return (
     <div className='h-screen w-full p-7 bg-black-zinc-900 text-white'>
        <Header changeUser={props.changeUser}/>
        <CreateTask/>
        <AllTask/>
     </div>
   )
 }
 
 export default AdminDash