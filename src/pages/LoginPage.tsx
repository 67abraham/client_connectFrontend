import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { RegisterData } from '../types/types';
import axios from 'axios';
import toast from 'react-hot-toast';



const DEFAULT_REGISTER:  RegisterData={
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
}


const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [register, setRegister] = useState<RegisterData>(DEFAULT_REGISTER);
  const [msg, setMsg]= useState("")
  const [isClick, setIsClick] = useState(false)
  const basedUrl = import.meta.env.VITE_BASE_USER_URL;

  const regex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/
  
  const [isLogin, setIsLogin] = useState(location.pathname !== '/register');

  useEffect(() => {
    setIsLogin(location.pathname !== '/register');
  }, [location.pathname]);

  const handleToggle = (loginMode: boolean) => {
    setIsLogin(loginMode);
    setMsg("");
    navigate(loginMode ? '/login' : '/register');

  };

  const validateData=()=>{
    if(location.pathname === "/login"){
      if(register.email && register.password){
        if(regex.test(register.email)){
          setMsg("")
          return true
        }else{
          setMsg("Invalid Email Address")
          setIsClick(false)
        }
      }else{
        setMsg("All Field Required")
        setIsClick(false)
      }

    }else{
      if(register.name && register.email && register.confirmPassword && register.password){
        if(register.password === register.confirmPassword){
          if(regex.test(register.email)){
            setMsg("")
            return true
          }else{
            setMsg("Invalid Email Address")
            setIsClick(false)
          }
        }else{
          setMsg("Password not Match ❌")
          setIsClick(false)
        }

      }else{
        setMsg("All Field is Required")
        setIsClick(false)
      }
    }

  }

  const handleSubmit = async(e: React.SubmitEvent) =>{
    e.preventDefault();
      if(validateData()){
        const user ={
          email: register.email,
          password: register.password
        }
        
        if(location.pathname === "/login"){
          try{
            console.log(user)
            const result = await axios.post(`${basedUrl}/login`, user);
            if(result.data){
              sessionStorage.setItem('user', JSON.stringify(result.data))
              navigate('/app/dashboard')
            }else{
              console.log(result.status)
              setIsClick(false)
              toast.error("Login Credential Incorrect", {
                position: "top-left"
              })

            }

          }catch(err){
            console.log("Server Error:", err)
            setIsClick(false)
            toast.error("Login Credential Incorrect", {
                position: "top-left"
              })
          }
          

        }else{

          try{
            sessionStorage.setItem('user', JSON.stringify(register));
            console.log(register)
            const result = await axios.post(`${basedUrl}/register`, register);
            console.log("axios it reach here")
            if(result.status === 201){
              // navigate("/register/verified_account")
              navigate("/login")
              // toast.success("Verify Account", {
              //   position: "top-left"
              // })
            
            }else{
              setIsClick(false)
            }

          }catch(err){
            console.log("Server Error:", err)
            toast.error("Account Already Exist", {
                position: "top-left"
              })
            setIsClick(false)

          }
          
        }
      }

    
    ;
  };

  function handleClick(){
    console.log("click is working")
    setIsClick(true)
  }

  


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 md:p-10 overflow-hidden">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">L</div>
            <span className="text-2xl font-bold text-gray-900">ClientConnect</span>
          </div>
          
          <div className="inline-flex rounded-lg bg-gray-100 p-1 mb-6 relative">
            {/* Animated background pill */}
            <motion.div 
              className="absolute top-1 bottom-1 bg-white rounded-md shadow-sm"
              initial={false}
              animate={{ 
                x: isLogin ? 4 : '100%', 
                width: 'calc(50% - 4px)' 
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{ left: 0 }}
            />
            
            <button 
              onClick={() => handleToggle(true)} 
              className={`relative z-10 px-6 py-2 text-sm font-bold transition-colors w-28 ${isLogin ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Login
            </button>
            <button 
              onClick={() => handleToggle(false)} 
              className={`relative z-10 px-6 py-2 text-sm font-bold transition-colors w-28 ${!isLogin ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Sign Up
            </button>
          </div>

          <motion.h1 
            key={isLogin ? "login-title" : "register-title"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-gray-900 mb-2"
          >
            {isLogin ? 'Welcome Back' : 'Create an Account'}
          </motion.h1>
          <p className="text-sm text-gray-500">
            {isLogin ? 'Enter your details to access your account.' : 'Join us to manage your projects efficiently.'}
          </p>

          <p className='text-red-800 font-bold p-1 text-left text-sm mb-2'>{msg}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="popLayout">
            {!isLogin && (
              <motion.div
                key="fullname"
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-600 mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  value={register?.name}
                  onChange={(e)=> setRegister({...register, name: e.target.value})}
                  placeholder="John Doe" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">Email Address</label>
            <input 
              type="email" 
              value={register?.email}
              onChange={(e)=> setRegister({...register, email: e.target.value })}
              placeholder="you@example.com" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-1.5">
               <label className="block text-sm font-medium text-gray-600">Password</label>
               {isLogin && <Link to="/password_reset" className="text-sm font-medium text-blue-600 hover:text-blue-700">Forgot password?</Link>}
            </div>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={register.password}
              onChange={(e)=> setRegister({...register, password:e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <AnimatePresence mode="popLayout">
            {!isLogin && (
              <motion.div
                key="register-extras"
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3 }}
                
              >
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-600 mb-1.5">Confirm Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    value={register.confirmPassword}
                    onChange={(e)=> setRegister({...register, confirmPassword:e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div className="flex items-start">
                   <input id="terms" type="checkbox" className="mt-1 w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
                   <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                     I agree to the <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                   </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button 
            onClick={handleClick}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-lg shadow-lg shadow-green-500/30 transition-all mt-6"
          >
            {isLogin ? isClick ? 'Please Wait...':'Login' : isClick ? 'Please Wait...':'Create Account'}
          </motion.button>
        </form>

        <div className="my-8 flex items-center">
           <div className="flex-grow border-t border-gray-200"></div>
           <span className="px-4 text-sm text-gray-400">OR</span>
           <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <button className="flex items-center justify-center py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700">
             Google
           </button>
           <button className="flex items-center justify-center py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700">
             LinkedIn
           </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;