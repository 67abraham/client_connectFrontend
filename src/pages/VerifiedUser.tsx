import { Lock } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { type UserInvite } from '../types/types'
import axios, { AxiosError } from 'axios'
import toast from 'react-hot-toast'

export const VerifiedUser = () => {
    const {code} = useParams()
    const token= code?.substring(code.indexOf("=")+1)
     const navigate = useNavigate();
     const [Udata, setUdata] = useState<UserInvite>()
     const [c_Email, setC_Email]= useState("")
     const [ loading, setLoading]= useState(false);
     const [msg, setMsg]=useState("")

    const baseUrl = import.meta.env.VITE_BASE_MAGIC_URL;
    
    const handlerUserInfo = async ()=>{
      setMsg("Please Wait...")
        try{
            const result = await axios.get(`${baseUrl}/info?code=${token}`)
            if(result.data){
                setUdata(result.data)
            }
        }catch(err){
          setMsg("Link is Expired, Please Try Again")
            console.log("Error:", err)
        }
    }

    const handlerAccountVer = async()=>{
        setLoading(true)
        const data = {"client_email": c_Email, "token": token, "dayExpiration": 3, "amount": 0}
        console.log(data)
        try{
            const result= await axios.post(`${baseUrl}/verified_acc`, data);
            if(result.data){
                sessionStorage.setItem('session_data',JSON.stringify(result.data))
                setLoading(false)
                navigate("/project/client_preview")
            }

        }catch(err){
             setLoading(false)
               toast.error("Wrong Credential", {position:"top-left"})
            console.log("error:", err)

          
            
         
        }
    }

    useEffect(()=>{
        handlerUserInfo()
    },[])
  return (
    <div>
    {Udata ? <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-10 text-center">
        <div className="flex justify-center items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">L</div>
          <span className="text-xl font-bold text-gray-900">ClientConnect</span>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
          You've been invited to view <br/> a project
        </h1>
        <p className="text-gray-600 mb-8">{Udata?.name} has shared the '{Udata?.projectName}' project with you.</p>

        <div className="text-left mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Confirm your email to continue</label>
          <input 
            type="email" 
            value={c_Email}
            onChange={(e)=> setC_Email(e.target.value)}
            placeholder="Enter your email address" 
            className="w-full bg-gray-50 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
          />
        </div>

        <button 
           onClick={handlerAccountVer}
           className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Lock size={18} />{loading ?"Please Wait, Security Checking.." :"View Project Dashboard"}
        </button>

        <div className="mt-12 text-xs text-gray-400 space-x-4">
          <a href="#" className="hover:underline">Help Center</a>
          <a href="#" className="hover:underline">Terms of Service</a>
        </div>
        <p className="text-xs text-gray-400 mt-2">© 2024 ClientConnect</p>
      </div>
    </div>: msg} </div>
  )
}
