import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { RegisterData } from '../types/types';
import axios from 'axios';
import toast from 'react-hot-toast';

const DEFAULT_REGISTER:  RegisterData={
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
}

const VerifyAccount: React.FC = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [userData, setUserData] = useState<RegisterData>(DEFAULT_REGISTER)
  const inputRef = useRef<HTMLInputElement>(null);
  const [click, setClick] = useState(false)
  const [resendClick, setResendClick]= useState(false)
  const baseUrl=import.meta.env.VITE_BASE_USER_URL

  useEffect(() => {
    inputRef.current?.focus();
    const user=sessionStorage.getItem('user')
    if(user){
      try{
      const pared= JSON.parse(user)
        setUserData(pared)
      }catch(err){
      console.log("Fail o parse the object", err)
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 6) {
      setCode(value);
    }
  };

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    setClick(true)
    try{
        if (code.length === 6) {
          const result = await axios.post(`${baseUrl}/verified_code?code=${code}`);
          if(result.data){
            toast.success("Account Verified" , {
                        position: "top-left"
                      })
            navigate('/login');
          }else{
            toast.error("Code Incorrect" , {
                        position: "top-left"
                      })
          }
        
        }
    }catch(err){
      console.log("Error:", err);
      setClick(false)
    }
   
  };

  const handleResendCode = async () =>{
    setResendClick(true)
    const getUserEmail = sessionStorage.getItem('user')
    try{
      if(getUserEmail){
        const parse = JSON.parse(getUserEmail);
        const result = await axios.post(`${baseUrl}/resend_code?email=${parse.email}`);
        if(result.data){
          toast.success("Code Send" , {
                        position: "top-left"
                      })
          setResendClick(false)
        } 
      }else{
        toast.error("System Error, Try Again" , {
                        position: "top-left"
                      });
       setResendClick(false)
      }

    }catch(err){
      setResendClick(false)
      console.log("Error: ", err)

      toast.success("Account Already Verified" , {
                        position: "top-left"
                      });
        setResendClick(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 md:p-10">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">L</div>
            <span className="text-2xl font-bold text-gray-900">ClientConnect</span>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Verify Your Account</h1>
          <p className="text-sm text-gray-500">
            We sent a 6-digit code to <span className="font-medium text-gray-700">{userData.email}</span>. Please enter it below to verify your identity.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex justify-center">
             <input
                ref={inputRef}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={handleChange}
                placeholder="000000"
                className="w-full px-4 py-4 bg-white border border-gray-300 rounded-lg text-center text-3xl font-bold text-gray-900 tracking-[0.5em] focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder-gray-200"
              />
          </div>

          <motion.button 
            whileTap={{ scale: 0.98 }}
            type="submit" 
            disabled={code.length !== 6}
            className={`w-full font-bold py-3 rounded-lg shadow-lg transition-all ${
              code.length === 6 
                ? 'bg-primary hover:bg-primary-hover text-white shadow-green-500/30' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
            }`}
          >
            {click ? "Verifying...":"Verify Account"}
          </motion.button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Didn't receive the code?</p>
          <button disabled={resendClick} onClick={handleResendCode} className="font-semibold text-blue-600 hover:text-blue-700 mt-1 transition-colors">{resendClick? "Please wait...":"Resend Code"}</button>
        </div>
        
        <div className="mt-6 text-center">
            <button onClick={() => navigate('/login')} className="text-sm text-gray-400 hover:text-gray-600 transition-colors">Back to Login</button>
        </div>
      </div>
    </div>
  );
};

export default VerifyAccount;