import React from 'react'

const AcceptTask = (props) => {
  return (
    <div>
       <div className='flex-shrink-0 h-[300px] w-[300px] bg-red-500 rounded-xl items-center'>
          <div className='flex justify-between items-end px-6 py-4'>
            <h3 className='bg-red-900 px-3 rounded'>{props.data.category}</h3>
            <h4>{props.data.taskDate}</h4>
          </div>
          <p className='px-3  text-xl font-extrabold'>{props.data.taskTitle}</p>
          <p className='px-3'>{props.data.taskDescription}</p>
          <div className='flex justify-between mt-4'>
            <button className='bg-green-500 py-1 px-2 text-sm m-2 rounded-xl'>Mark As completed</button>
            <button className='bg-red-900 py-1 px-2 text-sm m-2 rounded-xl'>Mark As failed</button>
          </div>
        </div>
        
    </div>
  )
}

export default AcceptTask
