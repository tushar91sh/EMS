import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

  const [userData, setUserData]= useContext(AuthContext)
  
  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [newTask, setNewTask] = useState({})
  const [category, setCategory] = useState('')

  const submitHandler=(e)=>{
       e.preventDefault()
     
       setNewTask({taskTitle,taskDescription,taskDate,category, active:false, newTask:true, failed:false, completed:false})
     
       const data = userData.employees
       
       data.forEach(function(elem){
            if(assignTo== elem.firstName){
              elem.tasks.push(newTask)
              elem.taskNumbers.newTask = elem.taskNumbers.newTask+1
            }
      })
      
      
      console.log(data)
      
      setTaskDate('')
      setAssignTo('')
      setCategory('')
      setTaskTitle('')
      setTaskDescription('')   
}

  return (
    <div>
      <div className='bg-[#1C1C1C] my-6'>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }}
         id="form" className='flex items-start justify-between px-5 py-5' >
          <div>
            <div>
            <h3>Task Title</h3>
            <input
            value={taskTitle}
            onChange={(e)=>{
              setTaskTitle(e.target.value)
            }}
            className=" text-sm py-1 px-2 w-10/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type='text' placeholder='make UI design'/>
            </div>
            <div>
            <h3>Date</h3>
            <input
             value={taskDate}
            onChange={(e)=>{
              setTaskDate(e.target.value)
            }}
            className="text-sm py-1 px-2 w-10/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="date"/>
            </div>
            <div>
            <h3>Assign to </h3>
            <input 
            value={assignTo}
            onChange={(e)=>{
              setAssignTo(e.target.value)
            }}
            className='text-sm py-1 px-2 w-10/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text"  placeholder="employee name"/>
            </div>
            <div>
            <h3>Category</h3>
            <input 
             value={category}
            onChange={(e)=>{
              setCategory(e.target.value)
            }}
            className='text-sm py-1 px-2 w-10/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text"  placeholder="design, dev, etc"/>
            </div>
          </div>
          <div className='mx-100 w-5/5'>
            <div>
            <h3>Description</h3>
            <textarea 
             value={taskDescription}
            onChange={(e)=>{
              setTaskDescription(e.target.value)
            }}
            className='text-lg w-8/5 h-[180px] p-1 m-0.5 font-medium  rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' name=''  id="" cols="30" rows="10"></textarea>
            </div>
            <button className='bg-red-500 rounded font-semibold p-2'>Create Task </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTask
