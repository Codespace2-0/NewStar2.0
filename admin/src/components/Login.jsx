import axios from 'axios'
import React, { useState } from 'react'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const Login = ({ setToken }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    
    const brandBlue = "#003366";
    const brandCream = "#F2EDE4";

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(backendUrl + '/api/users/login', { email, password })
            if (response.data.success) {
                localStorage.setItem("adminToken", response.data.token)
                localStorage.setItem("role", response.data.role)
                localStorage.setItem("adminName", response.data.user?.adminname || response.data.user?.empName || "Staff")
                setToken(response.data.token)
                toast.success("Welcome back to New Star Portal");
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error("Authorization failed. Please check credentials.")
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center w-full bg-[#FDFBF7]'>
            <div className='bg-white shadow-2xl rounded-sm px-10 py-12 max-w-md w-full border border-gray-100'>
                
                {/* Brand Identity */}
                <div className='flex flex-col items-center mb-10'>
                    <img src={assets.logo2} className='w-32 mb-6' alt="New Star Logo" />
                    <h1 className='text-xs font-bold tracking-[0.4em] uppercase text-gray-900'>
                        Management Portal
                    </h1>
                    <div className='h-[1px] w-12 mt-3' style={{ backgroundColor: brandBlue }}></div>
                </div>

                <form onSubmit={onSubmitHandler}>
                    <div className='mb-6 min-w-72'>
                        <p className='text-[10px] font-bold tracking-widest text-gray-900 uppercase mb-2'>
                            Administrative Email
                        </p>
                        <input 
                            onChange={(e) => setEmail(e.target.value)} 
                            value={email} 
                            className='w-full px-4 py-3 border-b border-gray-200 outline-none focus:border-[#003366] transition-all text-sm text-gray-900 placeholder:text-gray-300' 
                            type="email" 
                            placeholder='ADMIN@NEWSTAR.COM' 
                            required 
                        />
                    </div>

                    <div className='mb-8 min-w-72'>
                        <p className='text-[10px] font-bold tracking-widest text-gray-900 uppercase mb-2'>
                            Access Key
                        </p>
                        <input 
                            onChange={(e) => setPassword(e.target.value)} 
                            value={password} 
                            className='w-full px-4 py-3 border-b border-gray-200 outline-none focus:border-[#003366] transition-all text-sm text-gray-900 placeholder:text-gray-300' 
                            type="password" 
                            placeholder='••••••••' 
                            required 
                        />
                    </div>

                    <button 
                        className='w-full py-4 text-[10px] font-bold tracking-[0.3em] uppercase text-white transition-all duration-500 hover:bg-black shadow-xl shadow-[#003366]/20' 
                        style={{ backgroundColor: brandBlue }}
                        type="submit"
                    > 
                        Authorize Access 
                    </button>
                </form>

                {/* Secure Footer */}
                <div className='mt-10 flex items-center justify-center gap-2 opacity-30'>
                    <div className='w-2 h-2 rounded-full bg-green-500'></div>
                    <p className='text-[8px] font-bold tracking-widest text-gray-500 uppercase'>
                        Secure Encrypted Session
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login
