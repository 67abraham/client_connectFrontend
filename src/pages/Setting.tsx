import React, { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import type { User, UserPrincipal } from '../types/types';
import { getUserPri } from '../types/UserPrincipal';
import axios from 'axios';
import toast from 'react-hot-toast';

const DEFAULT_USER: User={
  email:'',
  title:'',
  oldPassword:'',
  newPassword:'',
  aboutYou:''

}


const Settings: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<User>(DEFAULT_USER)
  const[name_email, setName_Email]= useState<UserPrincipal>()
  const baseUrl = import.meta.env.VITE_BASE_UPDATE_URL


  const handlerUser = async ()=>{
    setLoading(true)

    try{

      const result = await axios.post(`${baseUrl}/edit_user`, user, {
        headers: { 
          Authorization:"Bearer "+name_email?.token, 
          "Content-Type":"application/json" 
        }})
      
        if(result.data){
          setUser(result.data)
          toast.success("Update Save", {position:"top-left"})
          setLoading(false)
        }

    }catch(err){
      console.log("Err:", err)
      setLoading(false)
    }
    //
  }

  const handlerFewUserData= async()=>{
    try{
      const result = await axios.get(`${baseUrl}/user_small_data`, {headers:{
        Authorization:"Bearer "+getUserPri()?.token, 
        "Content-Type":"application/json" 
      }})

      if(result.data){
        setUser({...user, title:result.data.title, aboutYou:result.data.aboutYou})
      }

    }catch(err){
      console.log(err)
    }

  }

  useEffect(()=>{

    const data = getUserPri()
    setName_Email(data)

    handlerFewUserData()
   

  },[])

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

      {/* Profile Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
         <div className="p-6 border-b border-gray-100">
           <h2 className="text-lg font-bold text-gray-900">Your Profile</h2>
           <p className="text-sm text-gray-500">Update your photo and personal details.</p>
         </div>
         <div className="p-8 space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-dark-sidebar flex items-center justify-center">
                 <img src="https://picsum.photos/80/80?random=1" alt="Profile" className="w-full h-full rounded-full object-cover" />
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">Change</button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">Remove</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                <input type="text" value={name_email?.name} 
                placeholder="Alex Doe" disabled={true} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Professional Title</label>
                <input type="text" value={user.title || "Developer"} onChange={(e)=> setUser({...user, title:e.target.value})}
                 placeholder="UX/UI Designer" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input type="email" disabled={true} value={name_email?.email} onChange={(e)=> setUser({...user, email:e.target.value})}
              placeholder="alex.doe@example.com" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">About Me</label>
              <textarea rows={4} 
              value={user.aboutYou} onChange={(e)=> setUser({...user, aboutYou:e.target.value})}
              placeholder="Tell us a bit about yourself..." className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary resize-none"></textarea>
            </div>
         </div>
         {/* <div className="px-8 py-4 bg-gray-50 text-right">
            <button className="px-6 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-hover transition-colors shadow-sm">Save Changes</button>
         </div> */}
      </div>

      {/* Payments Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
         <div className="p-6 border-b border-gray-100">
           <h2 className="text-lg font-bold text-gray-900">Payments</h2>
           <p className="text-sm text-gray-500">Connect your Stripe account to receive payments from clients.</p>
         </div>
         <div className="p-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <CheckCircle size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-900">Stripe Account Connected</p>
                <p className="text-sm text-gray-500">You are ready to receive payments.</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-hover shadow-sm">Manage Stripe</button>
         </div>
      </div>

      {/* Security Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-12">
         <div className="p-6 border-b border-gray-100">
           <h2 className="text-lg font-bold text-gray-900">Security Settings</h2>
           <p className="text-sm text-gray-500">Manage your password and two-factor authentication.</p>
         </div>
         <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Current Password</label>
                  <input type="password" value={user.oldPassword} onChange={(e)=> setUser({...user, oldPassword:e.target.value})}
                  placeholder="........" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary" />
               </div>
               <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">New Password</label>
                  <input type="password" value={user.newPassword} onChange={(e)=> setUser({...user, newPassword:e.target.value})}
                  placeholder="Enter new password" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary" />
               </div>
            </div>
            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="font-bold text-gray-900">Two-Factor Authentication (2FA)</p>
                <p className="text-sm text-gray-500">Add an extra layer of security to your account.</p>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                 <div className="w-6 h-6 bg-white rounded-full absolute right-0 border border-gray-200 shadow-sm scale-110"></div>
              </div>
            </div>
         </div>
         <div className="px-8 py-4 bg-gray-50 text-right">
            <button onClick={handlerUser} 
            className="px-6 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-hover transition-colors shadow-sm">{loading? "Updating...": "Update Setting"}</button>
         </div>
      </div>

    </div>
  );
};

export default Settings;