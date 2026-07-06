import React, { useContext, useEffect, useState } from 'react'
import Login from './components/auth/Login'
import EmployeeDashboard from './components/dashboard/EmployeeDashboard'
import Header from './components/other/Header'
import AdminDashboard from './components/dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'
import { setLocalStorage } from './utils/localStorage'
const App = () => {
  setLocalStorage();
   
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [authdata, setUserData] = useContext(AuthContext)
  
  useEffect(() => {
    if(authdata){
      const loggedInUser = localStorage.getItem("loggedInUser")
      if(loggedInUser){
        setUser(loggedInUser.role)
      }
    }
  }, [authdata])
  
   const handleLogin = (email, password)=>{
    if(email =="admin@me.com" && password=="123"){
       setUser('admin')
       localStorage.setItem('loggedInUser', JSON.stringify({role:'admin'}))      

    }
    else if(authdata){
      const employee =authdata.employees.find((e)=> email == e.email && e.password== password)
      if(employee){
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({role:'employee'}))
    }
  }
    else{
      alert("invalid credentials")
    }
  }
  
 

  return (
    <div>
    {!user && <Login handleLogin={handleLogin} />}
    {user === "admin" && <AdminDashboard />}
    {user === "employee" && <EmployeeDashboard data={loggedInUserData} />}
     
    </div>
  )

   }
export default App
