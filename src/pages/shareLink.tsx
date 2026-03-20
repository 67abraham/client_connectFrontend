import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Link, Copy, RotateCcw } from 'lucide-react';
import axios from 'axios';
import { getUserPri } from '../types/UserPrincipal';

const ShareLink: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blurEnabled, setBlurEnabled] = useState(true);
  const [linkValue, setLinkValue]= useState("")
  const [ duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);

  const baseUrl = import.meta.env.VITE_BASE_MAGIC_URL;


  const handerLinkCreation = async()=>{

   const magicLink = {"fileId":id,"projectId":sessionStorage.getItem('projectId'), "dayExpiration": duration || '3'};
   const getUser =getUserPri();
   console.log(magicLink)
   try{
      const result  = await axios.post(`${baseUrl}/creat_link`, magicLink, {headers:{
         Authorization: "Bearer "+getUser?.token,
         "Content-Type": "application/json"
      }})

      if(result.data){
         setLinkValue(result.data)
         setLoading(true)
      }

      setLoading(false)

   }catch(err){
      console.log(err)
   }
   //
  }



  return (
    <div className="max-w-4xl mx-auto pt-10">
       <div className="mb-6">
          <p className="text-sm text-gray-500 mb-2">
             <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate('/app/projects')}>Projects</span> / <span className="cursor-pointer hover:text-gray-900" onClick={() => navigate(`/app/projects/${id}`)}>ClientConnect Redesign</span> / Share
          </p>
          <h1 className="text-3xl font-bold text-gray-900">Manage Client Access</h1>
          <p className="text-gray-600 mt-2">Generate a secure, temporary link for your client to view the project.</p>
       </div>

       <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
             <h2 className="text-lg font-bold text-gray-900">Generate Secure Link</h2>
          </div>
          <div className="p-8">
             <div className="mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-2">Secure Share Link (JWT)</label>
                <div className="flex gap-4">
                   <div className="relative flex-grow">
                      <div className="absolute left-3 top-3 text-gray-400"><Link size={18} /></div>
                      <input 
                        type="text" 
                        readOnly
                        value={linkValue || "click generate link..."} 
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-10 py-3 text-gray-600 outline-none"
                      />
                      <div className="absolute right-3 top-3 text-gray-400 cursor-pointer hover:text-gray-600"><Copy size={18} /></div>
                   </div>
                   <button onClick={handerLinkCreation} className="px-6 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg flex items-center gap-2 transition-colors">
                      <RotateCcw size={18} /> {loading ? "Generating...": "Generate Link"}
                   </button>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Set Link Expiration</label>
                   <select value={duration} onChange={(e)=> setDuration(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary">

                      <option value="3">3 Days</option>
                      <option value="7">7 Days</option>
                      <option value="14">14 Days</option>
                      <option value="20">20 Days</option>
                      <option value="30">30 Days</option>
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Blur Preview Until Payment</label>
                   <div 
                      className="flex items-center gap-3 cursor-pointer"
                      onClick={() => setBlurEnabled(!blurEnabled)}
                   >
                      <div className={`w-14 h-7 rounded-full p-1 transition-colors ${blurEnabled ? 'bg-primary' : 'bg-gray-300'}`}>
                         <div className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform ${blurEnabled ? 'translate-x-7' : 'translate-x-0'}`}></div>
                      </div>
                      <span className="text-gray-700 font-medium">{blurEnabled ? 'Enabled' : 'Disabled'}</span>
                   </div>
                </div>
             </div>
          </div>
          <div className="px-8 py-6 bg-gray-50 text-right border-t border-gray-100">
             <button className="px-8 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg shadow-lg shadow-green-500/20 transition-all">
                Copy & Share
             </button>
          </div>
       </div>
    </div>
  );
};

export default ShareLink;