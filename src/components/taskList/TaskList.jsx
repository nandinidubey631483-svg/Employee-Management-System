import React from 'react'
import AcceptTask from './acceptTask'
import FailedTask from './failedTask'
import NewTask from './newTask'
import CompleteTask from './completeTask'

const TaskList = ({data}) => {
    console.log(data)
  return (
    <div id='tasklist' className='h-[55%] overflow-x-auto w-full flex items-center justify-start flex-nowrap  gap-5 py-5  mt-10'>
      {data.tasks.map((tasks,idx)=>{
        
        if(tasks.active){
            return <AcceptTask key={idx} data={tasks}/>
        }
        if(tasks.completed){
            return <CompleteTask key={idx} data={tasks}/>
        }
        if(tasks.failed){
            return <FailedTask key={idx} data={tasks}/>
        }
        if(tasks.newTask){
            return <NewTask key={idx} data={tasks}/>
        }
      })}
        
    </div>
  )
}

export default TaskList