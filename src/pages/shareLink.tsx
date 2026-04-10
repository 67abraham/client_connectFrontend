import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link, Copy, RotateCcw} from 'lucide-react';
import axios from 'axios';
import { getUserPri } from '../types/UserPrincipal';
import toast from 'react-hot-toast';

const ShareLink: React.FC = () => {
  const { id } = useParams();
  const [linkValue, setLinkValue]= useState("")
  const [ duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileAmount, setFileAmount]= useState("")

  const baseUrl = import.meta.env.VITE_BASE_MAGIC_URL;
  

  const handerLinkCreation = async()=>{
   const magicLink = {"fileId":id,"projectId":sessionStorage.getItem('projectId'), "dayExpiration": duration || '3', "amount":fileAmount};
   const getUser =getUserPri();
   console.log(magicLink)
   try{
      if(fileAmount !== null){
            const result  = await axios.post(`${baseUrl}/creat_link`, magicLink, {headers:{
            Authorization: "Bearer "+getUser?.token,
            "Content-Type": "application/json"
         }})

         if(result.data){
            setLinkValue(result.data)
            setLoading(true)
         }

      }else{
          toast.error("Amount Can't Empty", {position:"top-left"})
      }
      

      setLoading(false)
     

   }catch(err){
      toast.error("No Client Added to Project", {position:"top-left"})
      console.log(err)
   }
   
  }



  return (
    <div className="max-w-4xl mx-auto pt-10">
       <div className="mb-6">
          
          <h1 className="text-3xl font-bold text-gray-900">Manage Client Access</h1>
          <p className="text-gray-600 mt-2">Generate a secure, temporary link for your client to view the project and make payment.</p>
       </div>

       <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
             <h2 className="text-lg font-bold text-gray-900">Generate Secure Link</h2>
          </div>
          <div className="p-8">
             <div className="mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-2">Secure Share Link</label>
                <div className="flex gap-4">
                   <div className="relative flex-grow">
                      <div className="absolute left-3 top-3 text-gray-400" ><Link size={18} /></div>
                      <input 
                        type="text"
                        readOnly
                        value={linkValue || "click generate link..."} 
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-10 py-3 text-gray-600 outline-none"
                      />
                      <div className="absolute right-3 top-3 text-gray-400 cursor-pointer hover:text-gray-600"><Copy size={18} onClick={()=> navigator.clipboard.writeText(linkValue)} /></div>
                   </div>
                   <button onClick={handerLinkCreation} className="px-6 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg flex items-center gap-2 transition-colors">
                      <RotateCcw size={18} /> {loading ? "Generating...": "Generate Link"}
                   </button>
                </div>
             </div>

             <div>
               <h2>Amount to be Paid <span className="text-red-500">*</span> </h2>
               <input type='number'
               placeholder='100'
               inputMode='numeric'
               value={fileAmount}
               onChange={(e)=>setFileAmount(e.target.value)}
               className='p-2 border rounded bg-gray-50 border-gray-200'

               />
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
                   <label className="block text-sm font-bold text-gray-700 mb-2">Note:</label>
                   <p className="text-gray-500 text-sm">Client Will be Authenticated by email provided in the project</p>
                   
                </div>
             </div>
          </div>
          <div className="px-8 py-6 bg-gray-50 text-right border-t border-gray-100">
             <button onClick={()=> navigator.clipboard.writeText(linkValue)} className="px-8 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg shadow-lg shadow-green-500/20 transition-all">
                Copy & Share
             </button>
          </div>
       </div>
    </div>
  );
};

export default ShareLink;