import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'

export const CreateNewPassword = () => {
    const {id} = useParams()
    const nagivate = useNavigate()

    const [loading, setLoading]=useState(false)
    const [password, setPassword]=useState({"newPassword":'', "confirmPassword": ''})

    const baseUrl = import.meta.env.VITE_BASE_USER_URL
    const handlerPasswordChange = async ()=>{
        setLoading(true)
        try{
            if(!password.confirmPassword && !password.newPassword){ toast.error("All field required", {position: "top-left"}); setLoading(false); return}
            if(password.newPassword === password.confirmPassword){
                const result = await axios.get(`${baseUrl}/reset_password?token=${id}&&new_password=${password.newPassword}`)
                if(result.data){
                    toast.success("Password reset successful", {position:"top-left"})
                    nagivate("/login")

                }
            }

        }catch(err){
            toast.error("token expired", {position: "top-left"})
            setLoading(false)
            console.log("Error:", err)
        }
        //
    }
  return (
    <div>
         <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-10 text-center">
            <div className="flex justify-center items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">L</div>
              <span className="text-xl font-bold text-gray-900">ClientConnect</span>
            </div>
    
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
              Create New Password
            </h1>
    
            <div className="text-left mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
              <input 
                type="password" 
                value={password.newPassword}
                onChange={(e)=> setPassword({...password, newPassword:e.target.value})}
                placeholder="Enter new password" 
                className="w-full bg-gray-50 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
              />
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
               <input 
                type="password" 
                value={password.confirmPassword}
                onChange={(e)=> setPassword({...password, confirmPassword:e.target.value})}
                placeholder="Enter confirm password" 
                className="w-full bg-gray-50 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
              />
            </div>
    
            <button 
               onClick={handlerPasswordChange}
               className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? `Resetting` :"Reset Password"}
            </button>
    
            <div className="mt-12 text-xs text-gray-400 space-x-4">
              <a href="#" className="hover:underline">Help Center</a>
              <a href="#" className="hover:underline">Terms of Service</a>
            </div>
            <p className="text-xs text-gray-400 mt-2">© 2024 ClientConnect</p>
          </div>
        </div> </div>
  )
}
