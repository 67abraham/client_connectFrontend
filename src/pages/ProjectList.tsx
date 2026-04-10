import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Grid, List, Plus, MoreVertical, X } from 'lucide-react';
import { type CreProject, type ReProject } from '../types/types';
import axios from 'axios';
import toast from 'react-hot-toast';
import { getUserPri } from '../types/UserPrincipal';

const DEFAULT_CREATE_PROJECT:CreProject={
  projectName: "",
  description:"",
  dueDate: "",
  budget: "",

}

const ProjectCard = ({ projectId, projectName, description, status, dateCreated, onClick }: any) => (
  <div key={projectId} onClick={onClick} className="bg-white p-6 items-start rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="font-bold text-gray-900 text-lg group-hover:text-primary transition-colors">{projectName}</h3>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
      <button className="text-gray-400 hover:text-gray-600">
        <MoreVertical size={20} />
      </button>
    </div>
    <div className="flex items-center justify-between mt-6">
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status === 'Completed'? "bg-green-100 text-green-700":"bg-yellow-100 text-yellow-700"}`}>
        {status}
      </span>
      <span className="text-xs text-gray-400">{dateCreated}</span>
    </div>
  </div>
);

const CreateProjectModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const [createPj, setCreatePj]= useState<CreProject>(DEFAULT_CREATE_PROJECT);
    const navigate = useNavigate();
    const [msg, setMsg] = useState("");
    const[loading, setLoading]= useState(false)
    const baseUrl = import.meta.env.VITE_BASE_PROJECT_URL;

  if (!isOpen) return null;

  function validateProjectData(){
    if(createPj.budget&& createPj.projectName&&createPj.description&&createPj.dueDate){
        setMsg("")
        return true;
    }else{
        setMsg("All Field Required")
        setLoading(false)
        return false
    }
  }

  const crePj = async()=>{
    setLoading(true)
    try{
        const getUser = getUserPri()
         if (getUser?.token) {
           if(validateProjectData()){
               const result = await axios.post(`${baseUrl}/create_project`, createPj, 
                   {headers:{
                       Authorization : "Bearer "+getUser.token,
                       "Content-Type": "application/json"
                   }}
               )
               if(result.data){
                navigate(`/app/projects/${result.data.projectId}`)
               }
           }
           
         }else{
           navigate("/login")
           toast.error("Session Expired",{position:"top-left"})
        }

    }catch(err){
        console.log("Error:", err)
        navigate("/login")
        sessionStorage.removeItem('user')
        toast.error("Session Expired",{position:"top-left"})
    }
    
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Create New Project</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
        </div>
        <div className="p-6 space-y-5">
            <h2 className='text-red-600 mb-1'>{msg}</h2>
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
             <input type="text" 
             placeholder="e.g., Q3 Marketing Campaign Website" 
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
             value={createPj?.projectName}
             onChange={(e)=> setCreatePj({...createPj, projectName: e.target.value})}
             />
           </div>
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Project Budget</label>
             <input type="number" 
             placeholder="e.g., 100 -100K" 
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
             value={createPj?.budget}
             onChange={(e)=> setCreatePj({...createPj, budget: e.target.value})}
             />
           </div>

           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Project Due Date</label>
             <input type="date" 
             placeholder="e.g., Full Date" 
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
             value={createPj?.dueDate}
             onChange={(e)=> setCreatePj({...createPj, dueDate: e.target.value})}
             />
           </div>
         
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Project Description</label>
             <textarea rows={4} placeholder="Provide a brief summary of the project goals and deliverables..." 
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
             value={createPj.description}
             onChange={(e)=> setCreatePj({...createPj, description:e.target.value})}
             ></textarea>
           </div>
        </div>
        <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
          <button onClick={crePj} className="px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-hover transition-colors shadow-sm">{loading ? "Project Creating..":"Create Project"}</button>
        </div>
      </div>
    </div>
  );
};

const ProjectsList: React.FC = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [getProject, setGetProject]=useState<ReProject[]>([])
  const [msg, setMsg] = useState("");
  const [search, setSearch]= useState("");
  const [value_opt, setValue_opt]= useState("")

  const baseUrl = import.meta.env.VITE_BASE_PROJECT_URL

  const userProj = async(token: string)=>{
    setMsg("Loading Project, Please Wait..")

    try{
        const result = await axios.get<ReProject[]>(`${baseUrl}/all_projects`,
            {
                headers:{
                    Authorization: "Bearer "+token,
                    "Content-Type": "application/json"
        }})

        if(result.data.length>0){
            setGetProject(result.data)
            setMsg("")
        }else{
            setMsg("No Project Found")
        }
    }catch(err){
        sessionStorage.removeItem('user')
        console.log("Error:", err)
        navigate("/login")
        setMsg("Error Loading")
        toast.error("Session Expired",{position:"top-left"})

    }
  }

  const searchItem=async()=>{
    console.log(search)
    setGetProject([])
    try{
        const getToken = getUserPri()
        if(search && getToken?.token){
            const result = await axios.get<ReProject[]>(`${baseUrl}/search_project?data=${search}`,
            {
                headers:{
                    Authorization: "Bearer "+getToken.token,
                    "Content-Type": "application/json"
            }})
            if(result.data.length>0){
                setGetProject(result.data)
                setMsg("")
                setSearch("")
            }else{
                setMsg("No Project Match")
               
            }
        }else{
            toast.error("search empty",{
                position: "top-center"
            })
        }
    }catch(err){
        sessionStorage.removeItem("user")
        console.log("Error:", err)
        navigate("/login")
    }

   

  }

   const filterSearch= async(data)=>{
      console.log(data)
      setGetProject([])
      const user = getUserPri()
      try{
        if(data){
          const result = await axios.get<ReProject[]>(`${baseUrl}/filter_project?data=${data}`, {headers:{Authorization : "Bearer "+user?.token, "Content-Type" : "application/json"}})
          if(result.data){
            setGetProject(result.data)
          }

          if(result.data.length >0){
            setMsg("")
          }else{
            setMsg("No Filter Match")
          }

        }
      }catch(err){
        console.log(err)
      }

    }
 
   useEffect(() => {
      const getUser = getUserPri();
      if (getUser?.token) {
        userProj(getUser.token);
      }else{
        // sessionStorage.removeItem('user')
        // navigate("/login")
      }
      console.log("i was here")
    }, []);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900">My Projects</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus size={20} /> Create New Project
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input 
            type="text" 
            value={search}
            onKeyDown={(e)=>{if(e.key === 'Enter'){searchItem()}}}
            onChange={(e)=> setSearch(e.target.value)}
            placeholder="Search projects..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" 
          />
        </div>
        <div className="flex gap-2">
           <select onChange={(e)=> {filterSearch(e.target.value); setValue_opt(e.target.value)}} value={value_opt} className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary outline-none cursor-pointer">
             <option defaultValue ="">Status</option>
             <option value='in process'>In Process</option>
             <option value ='Completed'>Completed</option>
           </select>
           
           <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white">
             <button className="p-2.5 bg-blue-50 text-blue-600"><Grid size={20} /></button>
             <button className="p-2.5 text-gray-400 hover:bg-gray-50"><List size={20} /></button>
           </div>
        </div>
      </div>

      
      {/* Grid */}
        {<h2>{msg}</h2>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {getProject.map((p) => (
          <ProjectCard 
             key={p.projectId}
             {...p}
             onClick={() => navigate(`/app/projects/${p.projectId}`)}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-12 gap-2">
        <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 font-medium flex items-center gap-2">Previous</button>
        <button className="w-10 h-10 bg-blue-600 text-white rounded-lg font-medium">1</button>
        <button className="w-10 h-10 hover:bg-gray-100 text-gray-600 rounded-lg font-medium transition-colors">2</button>
        <button className="w-10 h-10 hover:bg-gray-100 text-gray-600 rounded-lg font-medium transition-colors">3</button>
        <span className="w-10 h-10 flex items-center justify-center text-gray-400">...</span>
        <button className="w-10 h-10 hover:bg-gray-100 text-gray-600 rounded-lg font-medium transition-colors">10</button>
        <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 font-medium flex items-center gap-2">Next</button>
      </div>

      <CreateProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default ProjectsList;