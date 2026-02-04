import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Add from './pages/Add'
import List from './pages/List'
import Orders from './pages/Orders'
import Login from './components/Login'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddSupplier from './pages/AddSupplier';
import AddSupplierList from './pages/AddSupplierList'
import AddEmployee from './pages/AddEmployee'
import EmployeeList from './pages/EmployeeList'
import ShopReveiws from './pages/ShopReveiws'
import UserList from './pages/UserList'
import FrontPage from './pages/FrontPage'

export const backendUrl = import.meta.env.VITE_BACKEND_URL
export const currency = 'Rs.'

const App = () => {

  const [token, setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):'');

  useEffect(()=>{
    localStorage.setItem('token',token);
  },[token])

  return (
    <div className='min-h-screen bg-gray-50 overflow-y-hidden '>
      <ToastContainer />
      {token === "true"
        ? <Login setToken={setToken} />
        : <>
          <Navbar setToken={setToken} />
          <hr />
          <div className='flex w-full max-h-screen '>
            <Sidebar />           
            <div className="w-[72%] mt-32 mb-8 text-gray-600 text-base h-[calc(100vh-6rem)] overflow-y-auto pr-4 ml-[23%] pb-20 ">
             <Routes>
               <Route path='/' element={<FrontPage />} />
               <Route path='/add' element={<Add token={token} />} />
               <Route path='/list' element={<List token={token} />} />
               <Route path='/orders' element={<Orders token={token} />} />
               <Route path='/AddSupplier' element={<AddSupplier />} />
               <Route path='/AddEmployee' element={<AddEmployee />} />
               <Route path='/AddSupplierList' element={<AddSupplierList token={token} />} />
               <Route path='/EmployeeList' element={<EmployeeList token={token} />} />
               <Route path='/ShopReviews' element={<ShopReveiws />} />
               <Route path='/UserList' element={<UserList />} />
             </Routes>
           </div>

          </div>

          <div className="fixed bottom-0 left-0 w-full h-4 bg-gray-50 ">
            <p></p>
          </div>
        </>
      }
    </div>
  )
}

export default App