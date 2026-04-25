import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'

export const PasswordRest = () => {
    const [loading, setLoading]= useState(false)
    const [c_Email, setC_Email] = useState("")
    const [disable, setDisable] = useState(false)

    const baseUrl= import.meta.env.VITE_BASE_USER_URL

    const handlerPasswordAccountVerify = async ()=>{
        setLoading(true)

        try{
            if(c_Email){
                const result = await axios.get(`${baseUrl}/reset_code?email=${c_Email}`)
                if(result.data){
                    setDisable(true)
                    toast.success("Reset Link Sent to Email", {position:"top-left"})
    
                }
            }else{

                toast.error("email is required", {position:"top-left"})
                setLoading(false)
            }

        }catch(err){
             setDisable(false)
             setLoading(false)
            toast.error("Account Not Exist", {position:"top-left"})
            console.log("Error", err)
        }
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
              Reset Password
            </h1>
    
            <div className="text-left mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Enter Email to Verify Account</label>
              <input 
                type="email" 
                value={c_Email}
                disabled={disable}
                onChange={(e)=> setC_Email(e.target.value)}
                placeholder="Enter your email address" 
                className="w-full bg-gray-50 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
              />
            </div>
    
            <button 
               onClick={handlerPasswordAccountVerify}
               disabled={disable}
               className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? `Verifying...` :"Submit"}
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
