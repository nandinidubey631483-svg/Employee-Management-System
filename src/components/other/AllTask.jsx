import React from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { useContext } from 'react'

const AllTask = () => {
   
    const [userData,setUserData] = useContext(AuthContext)    
  return (
    
    <div className='bg-zinc-800 p-5 rounded mt-5 '>
        <div className= 'bg-red-400 py-2 px-4 flex justify-between rounded mb-2'>
            <h2 className='text-lg font-medium w-1/5 '>Employee Name</h2>
            <h3 className='text-lg font-medium w-1/5 '>New Task</h3>
            <h5 className='text-lg font-medium w-1/5 '>Active Task</h5>
            <h5 className='text-lg font-medium w-1/5 '>Completed</h5>
            <h5 className='text-lg font-medium w-1/5 '>Failed</h5>
        </div>
        
        <div className=' '>
            {userData.map(function(elem,idx){
            return <div key={idx} className= 'border-2 border-emerald-500 py-2 px-4 flex justify-between rounded mb-2'>
            <h2  key={idx} className='text-lg font-medium w-1/5 '>{elem.firstname}</h2>
            <h3  key={idx} className='text-lg font-medium w-1/5 text-blue-600'>{elem.taskNumber.newTask}</h3>
            <h5 key={idx} className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskNumber.active}</h5>
            <h5 key={idx} className='text-lg font-medium w-1/5 text-white-600'>{elem.taskNumber.completed}</h5>
            <h5 key={idx} className='text-lg font-medium w-1/5 text-red-600'>{elem.taskNumber.failed}</h5>
        </div>
        })}
        </div>
        
        

    </div>
  )
}

export default AllTask