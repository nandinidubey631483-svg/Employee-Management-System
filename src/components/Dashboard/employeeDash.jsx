import React from 'react'
import Header from '../other/Header'
import TaskListNum from '../other/TaskListNum'
import TaskList from '../taskList/TaskList'

const EmployeeDash = (props) => {
  
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
      <Header changeUser={props.changeUser} data={props.data}/>  
      <TaskListNum data={props.data}/>
      <TaskList data={props.data}/>
    </div>
  )
}

export default EmployeeDash