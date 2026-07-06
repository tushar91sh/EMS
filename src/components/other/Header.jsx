import React, { useState } from 'react'


    const Header = () => {
  
    const logoutUser= () =>{
      localStorage.setItem('loggedInUser', '')
        window.location.reload()  
    }


  return (
    <div className='flex items-end justify-between'>
      <h1 className="text-2xl font-medium mt-8 ml-8">Hello <br/><span className='text-3xl font-semibold'>Username</span></h1>
      <button onClick={logoutUser} className='bg-red-500 mt-8 px-2 py-2 mr-8 rounded text-white'>Log out</button>
    </div>
  )
}

export default Header
