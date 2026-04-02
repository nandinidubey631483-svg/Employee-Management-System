import React from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'    

const CreateTask = () => {
    const [userData,setUserData] = useContext(AuthContext)
    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignedTo, setAssignedTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState({})


    const submitHandler = (e)=>{
        e.preventDefault()
        setNewTask({
            title: taskTitle,
            description: taskDescription,
            date: taskDate,
            category: category,
            active: false,
            newTask: true,
            failed:false,
            completed: false
        })
        const data= userData
        data.forEach(function(elem){
            if(assignedTo == elem.firstname){
                elem.tasks.push(newTask)
                console.log(elem)
                console.log(elem.tasks)
            }

        })
        
        console.log(data)
        setUserData(data)
        setTaskTitle('')
        setTaskDescription('')
        setTaskDate('')
        setAssignedTo('')
        setCategory('')
           
        
    }
  return (
     <div className='p-5 bg-zinc-800 mt-5 rounded'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-wrap w-full items-start  justify-between' >

                <div className='w-1/2'>
                     <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                    <input
                     value={taskTitle}
                     onChange={(e)=>{
                        setTaskTitle(e.target.value)
                     }}
                     className='text-sm py-2 px-3 w-4/5 rounded outline-none bg-zinc-800 border border-zinc-400 text-white placeholder-gray-400' type="text" placeholder='Make a UI Design' />
                </div >

                    <div className='w-full mt-2'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                    <input 
                    value={taskDate}
                     onChange={(e)=>{
                        setTaskDate(e.target.value)
                     }}
                    className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-zinc-800 border border-zinc-400 text-white placeholder-gray-400'  type="date" />
                </div>
                <div className='w-full mt-2'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
                <input 
                 value={assignedTo}
                 onChange={(e)=>{
                    setAssignedTo(e.target.value)
                 }}
                 className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-zinc-800 border border-zinc-400 text-white placeholder-gray-400'  type="text" placeholder='employee name'/>

                </div>
                <div className='w-full mt-2' >
                      <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                <input 
                 value={category}
                 onChange={(e)=>{
                    setCategory(e.target.value)
                 }}
                 className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-zinc-800 border border-zinc-400 text-white placeholder-gray-400' type="text" placeholder='design,dev,etc color-gray' />

                </div>
                
                    
             
                </div>
               
                <div className='w-1/2'>
                    <h3 className='text-sm text-gray-300 mb-0.5' >Description</h3>
                    <textarea 
                        value={taskDescription}
                        onChange={(e)=>{
                            setTaskDescription(e.target.value)
                        }}
                    className='w-full text-sm py-1 px-2 w-4/5 rounded outline-none bg-zinc-800 border border-zinc-400' name="" id="" cols="30" rows="10"></textarea>
                    <button className='w-full mt-4  bg-emerald-500 py-3 hover:bg-emerald-600 text-white px-5 py-2 rounded'>
                          Create Task
                    </button>
                
                </div>
                
            </form>
        </div>
  )
}

export default CreateTask