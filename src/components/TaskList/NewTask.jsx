import React from 'react'

const NewTask = (props) => {
  return (
    <div>
        <div className='flex-shrink-0 h-[300px] w-[300px] bg-red-300 rounded-xl'>
          <div className='flex justify-between items-end px-6 py-4'>
            <h3 className='bg-red-600 px-3 rounded'>{props.data.category}</h3>
            <h4>{props.data.taskDate}</h4>
          </div>
          <p className='px-3  text-xl font-extrabold'>{props.data.taskTitle}</p> 
          <p className='px-3'>{props.data.taskDescription}</p>
          <div>
            <button className='mt-4'>Accept Task</button>
          </div>
        </div>
    </div>
  )
}

export default NewTask
