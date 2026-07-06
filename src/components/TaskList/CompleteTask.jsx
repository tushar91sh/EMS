import React from 'react'

const CompleteTask = (props) => {
  return (
    <div>
      <div className='flex-shrink-0 h-[300px] w-[300px] bg-emerald-500 rounded-xl'>
          <div className='flex justify-between items-end px-6 py-4'>
            <h3 className='bg-yellow-600 px-3 rounded'>{props.data.category}</h3>
            <h4>{props.data.taskDate}</h4>
          </div>
          <p className='px-3  text-xl font-extrabold'>{props.data.taskTitle}</p>
          <p className='px-3'>{props.data.taskDescription}</p>
          <div className='mt-5'>
            <button className=' rounded-xl bg-blue-500 w-full'>
              Complete
            </button>
          </div>
        </div>
    </div>
  )
}

export default CompleteTask
