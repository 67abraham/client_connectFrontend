import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Upload, Download, Trash2, Plus, X, File, Bell } from 'lucide-react';
import { type Files, type Client, type SingleProject, type uploadFiles } from '../types/types';
import axios, { AxiosError } from 'axios';
import { getUserPri } from '../types/UserPrincipal';
import toast from 'react-hot-toast';
import DeleteConfirmation from '../components/DeleteProject';
import { Chat } from './Chat';





const FileRow = ({ icon: Icon, name, fileId, size, link, deleFile }: any) => (
  <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg hover:shadow-sm transition-shadow group">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
        <Icon size={20} />
      </div>
      <div>
        <p className="font-semibold text-gray-800 text-sm">{name}</p>
        <p className="text-xs text-gray-400">{size}MB</p>
      </div>
    </div>
    <div className="flex items-center gap-3">
     <Link to={`/app/projects/${fileId}/share`}>
      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Share for Payment
        </span>

     </Link>

      <Link to={link} target='_blank' className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-50 transition-colors">
        <Download size={18} />
      </Link>
      <button onClick={deleFile} className="p-2 text-gray-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors">
        <Trash2 size={18} />
      </button>
    </div>
  </div>
);

//model
const DEFAULT_CLIENT ={
  clientId:"",
  name:"",
  email:"",
  contact_info:'',

}
const CreateProjectModal = ({ isOpen, onClose}: { isOpen: boolean; onClose: () => void }) => {
    const navigate = useNavigate();
    const [msg, setMsg] = useState("");
    const [client, setClient]= useState<Client>(DEFAULT_CLIENT)
    const[loading, setLoading]= useState(false)
    const baseUrl = import.meta.env.VITE_BASE_CLIENT_URL;
    
  if (!isOpen) return null;


  function validateProjectData(){
    if(client.name&& client.email&&client.contact_info){
        setMsg("")
        return true;
    }else{
        setMsg("All Field Required")
        setLoading(false)
        return false
    }
  }

  const creClient = async()=>{
    setLoading(true)
    const id= sessionStorage.getItem('projectId')
  
    try{
        const getUser = getUserPri()
         if (getUser?.token) {
           
           if(validateProjectData()){
               const result = await axios.post(`${baseUrl}/create_client?prod_id=${id}`, client, 
                   {headers:{
                       Authorization : "Bearer "+getUser.token,
                       "Content-Type": "application/json"
                   }}
               )

               if(result.data){
                setLoading(false)
                onClose()
                //navigate(`/app/projects/${id}`)
               }
           }
           
         }else{
           navigate("/login")
           sessionStorage.removeItem('user')
           toast.error("Session Expired",{position:"top-left"})
        }

    }catch(err){
        console.log("Error:", err)
        navigate("/login")
        sessionStorage.removeItem('user')
        setLoading(false)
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
             <label className="block text-sm font-medium text-gray-700 mb-1">Client Name</label>
             <input type="text" 
             placeholder="e.g., Abraham Doe" 
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
             value={client.name}
             onChange={(e)=> setClient({...client, name: e.target.value})}
             />
           </div>
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Client Email</label>
             <input type="email" 
             placeholder="e.g., example@gmail.com" 
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
             value={client.email}
             onChange={(e)=> setClient({...client, email: e.target.value})}
             />
           </div>

           <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Client Contact Info:</label>
             <input type="number" 
             placeholder="e.g., Q3 Marketing Campaign Website" 
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
             value={client.contact_info}
             onChange={(e)=> setClient({...client, contact_info: e.target.value})}
             />
           </div>


         
        </div>
        <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
          <button onClick={creClient} className="px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-hover transition-colors shadow-sm">{loading ? "Please wait...":"Add Client"}</button>
        </div>
      </div>
    </div>
  );
};

//model


const ProjectDetails: React.FC = () => {
  const { id } = useParams();
   const [isModalOpen, setIsModalOpen] = useState(false);
  const baseUrl = import.meta.env.VITE_BASE_PROJECT_URL;
  const baseUrlClient = import.meta.env.VITE_BASE_CLIENT_URL;
  const baseUrlFile = import.meta.env.VITE_BASE_FILE_URL;
  const [project, setProject]= useState<SingleProject>()
  const [disableBtn, setDisableBtn]= useState(false)
  const [changeStatus, setChangeStatus] = useState(false)
  const [clientDele, setClientDele]= useState(false)
  const [colorChang, setColorChang]= useState(false)
  const [reload, setReLoad]= useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading]=useState(false)
  const [loadingPer, setLoadingPer]=useState<number>(0)
  const [file, setFile]=useState<Files[]>()
  const [isDeleteCard, setIsDeleteCard]=useState(false)
  const [activeTab, setActiveTab]= useState("message")

  const navigate = useNavigate()

  sessionStorage.setItem("projectId", `${id}`);


  const getSignalProject= async()=>{
    const userToken = getUserPri()
    try{
      if(userToken?.token){
        const result = await axios.get<SingleProject>(`${baseUrl}/get_project?pro_id=${id}`, {headers:{
                       Authorization : "Bearer "+userToken.token,
                       "Content-Type": "application/json"
                   }})

        if(result.data){
          setProject(result.data);
          setFile(result.data.files)
        }
        if(result.data.client.length === 2){
            setDisableBtn(true)
        }else{
          setDisableBtn(false)
        }
        if(result.data.status === 'Completed'){
          setColorChang(true)
        }else{
          setColorChang(false)
        }
      }else{
        sessionStorage.removeItem('user')
        navigate("/login")
        toast.error("Session Expire", {position:"top-left"})
      }
  }catch(err){
    console.log("Error:", err)
    sessionStorage.removeItem('user')
        navigate("/login")
        toast.error("Session Expire", {position:"top-left"})
  }

  }

  const deleteClient= async(id:string)=>{
    const userToken = getUserPri()
    try{
      if(userToken?.token){
        const result = await axios.delete(`${baseUrlClient}/remove_client?client_id=${id}`, {headers:{
          Authorization : "Bearer "+userToken.token,
          "Content-Type" : "application.json"
        }})

        if(result.data){
          toast.success("Delete Success", {position:"top-left"})
          setClientDele(true)
          
        }

      }else{
        sessionStorage.removeItem('user')
        navigate("/login")
        toast.error("Session Expire", {position:"top-left"})
      }
    }catch(err){
      console.log("Error:", err)
    sessionStorage.removeItem('user')
        navigate("/login")
        toast.error("Session Expire", {position:"top-left"})

    }


    
  }

   const handlerStatusChange= async()=>{
    const status = 'Completed'
    const prodId = sessionStorage.getItem('projectId')
    const getToken = getUserPri()
    try{
      const result = await axios.put(`${baseUrl}/update/${status}/${prodId}`, status, {
        headers:{
          Authorization : "Bearer "+getToken?.token,
          "Content-Type" : "application/json"
        }
      })

      if(result.data){
        setChangeStatus(true)
        setColorChang(true)
      }

    }catch(err){
      console.log("Error: ", err)
      toast.error("System Error", {position:"top-left"})
     
    }

  }

  const handlerFile =async(files)=>{
    setUploading(true)
    try{
      if(files && files.length > 0){
        const getCurrentFile = files[0]
        const user = getUserPri()
        const fileInfo:uploadFiles = {"fileName": getCurrentFile.name, "projectId":sessionStorage.getItem('projectId'), "fileSize":(getCurrentFile.size / (1024 * 1024)).toFixed(2)  }
        const fileMeteData = new FormData;
        console.log(fileInfo.fileSize, fileInfo.projectId)
        fileMeteData.append("file", getCurrentFile)
        fileMeteData.append("fileInfo", JSON.stringify(fileInfo))
        

        const result = await axios.post<Files[]>(`${baseUrlFile}/upload_file`, fileMeteData, {
          headers:{
            Authorization :  "Bearer "+user?.token,
            "Content-Type" : "multipart/form-data"

          },
          onUploadProgress(progressEvent) {
            const percent:number =progressEvent.total ? Math.round((progressEvent.loaded * 100) / progressEvent.total):0;
            setLoadingPer(percent)
            
          },
        })

        if(result.data){
          getSignalProject()
          setUploading(false)

        }


      }

    }catch(err){
      setUploading(false)
      console.log("Error: ", err )
      toast.error("Upload Fail", {position:"top-left"})
    }
    
  }

  const handlerDeleFile=async(id:string)=>{
    const user = getUserPri();
    try{

      const result = await axios.delete(`${baseUrlFile}/delete_file`, {data: {"fileId":id, "prodjectId": sessionStorage.getItem("projectId") }, headers:{
        Authorization : "Bearer "+user?.token,
        "Content-Type" : "application/json"
      }})

      if(result.data){
        setClientDele(true)

      }

    }catch(err){
      console.log("Error: ", err )
      toast.error("Delete Fail", {position:"top-left"})

    }
    
  }

  //dangerious zone

  const handlerDeleteProject=async(id)=>{
    console.log(id)

    const user = getUserPri()
    try{
      const result = await axios.delete(`${baseUrl}/delete_project?prod_id=${id}`, {headers:{Authorization: "Bearer "+user?.token, "Content-Type": "application/json"}})
      if(result.data){
        navigate("/projects")
      }
    }catch(err){
      console.log("Error:", AxiosError.from(err))
    }
    
  }

  //handlerMessage 

  





  useEffect(()=>{
    getSignalProject()
    //handlerMessage()
    console.log("call again")
  },[changeStatus, clientDele, reload])

  return (
    <div className="max-w-7xl mx-auto pb-10">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{project?.projectName}</h1>
          <div className="flex items-center gap-2 mt-2">
             <span className="w-2 h-2 bg-yellow-500 rounded-full" style={colorChang ? {background:'green'}:{}}></span>
             <span className="text-yellow-600 font-medium" style={colorChang ? {color:'green'}:{}}>{project?.status}</span>
          </div>
        </div>
        <div className="flex gap-3">
            
            <button disabled={colorChang} onClick={handlerStatusChange} className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium shadow-sm transition-colors cursor-pointer" style={colorChang ? {backgroundColor:'gray'}:{}}>
              Mark as Complete
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          {/* Client Card */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                 <p className="text-gray-500">Project Client</p>
             <div className="block items-center gap-4 mb-6">
                    {project?.client ? project.client.map(eachClient => (
                        <div key={eachClient.clientId} className='flex justify-between w-full border-b border-gray-400 my-2'>
                          <div>
                              <h3 className=" block font-bold text-lg text-gray-900">{eachClient.name}</h3>
                              <p className="text-gray-500">{eachClient.email}</p>
                          </div>
                          <button onClick={()=> deleteClient(eachClient.clientId)} className='hover:text-red-500 cursor-pointer'>Delete</button> <br />
                        </div> 
                    )) 
                      :"No Client Created"
                    }
                    
             </div>
             <button disabled={disableBtn} onClick={()=> setIsModalOpen(true)} className="w-full py-2.5 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2 cursor-pointer" style={disableBtn ? {backgroundColor:"gray", cursor:"not-allowed"}:{}}>
               <Plus size={18} /> Add Client
             </button>
          </div>

          {/* Project Details */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <h3 className="font-bold text-gray-900 mb-4">Project Details</h3>
             <div className="space-y-4">
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-gray-500 text-sm">Start Date</span>
                 <span className="text-gray-900 font-medium text-sm">{project?.dateCreated}</span>
               </div>
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-gray-500 text-sm">Due Date</span>
                 <span className="text-gray-900 font-medium text-sm">{project?.dueDate}</span>
               </div>
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-gray-500 text-sm">Budget</span>
                 <span className="text-gray-900 font-medium text-sm">${project?.budget}</span>
               </div>
               <div className="flex justify-between pb-2">
                 <span className="text-gray-500 text-sm">Project ID</span>
                 <span className="text-gray-900 font-medium text-sm">PROJ-{project?.projectId}</span>
               </div>
             </div>
          </div>

          
        </div>

        {/* Main Content (Right Column) */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="bg-dark-sidebar text-gray-400 rounded-t-xl overflow-hidden flex text-sm font-medium">
              <button onClick={()=>setActiveTab("overview")} className="px-6 py-4 text-white border-b-2 border-primary bg-white/5 hover:bg-primary-hover cursor-pointer">Overview</button>
             <button onClick={()=>setActiveTab("file")} className="px-6 py-4 text-white border-b-2 border-primary bg-white/5 hover:bg-primary-hover cursor-pointer">Files</button>
             <button onClick={()=>setActiveTab("message")} className="px-6 py-4 text-white border-b-2 border-primary bg-white/5 hover:bg-primary-hover cursor-pointer flex"> Messages <Bell size={10}/></button>   
          </div>

          {activeTab === 'file' && (<div className="bg-white p-6 rounded-b-xl border border-gray-200 border-t-0 shadow-sm min-h-[500px]">
             <h3 className="font-bold text-lg text-gray-900 mb-6">Upload Files</h3>
             
             {/* Upload Area */}
             <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 mb-8 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group"
              onDragOver={(e)=> e.preventDefault()}
              onDrop={(e)=>{ e.preventDefault(); handlerFile(e.dataTransfer.files)}}
              onClick={()=> inputRef.current?.click()}
              aria-disabled={uploading}
             >
              {uploading? <p className='font-sm text-gray-900'> Uploading {loadingPer}%</p> : 
              <div className="w-full">
                  <div className="flex items-center justify-center">
                    <div  className="w-12 h-12 bg-green-100 text-green-600 rounded-full  flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Upload size={24} />
                    </div>
                  </div>
                  <input type='file' accept='.pdf, .jpeg, .jpg, .docx, .zip, .svg' ref={inputRef} hidden onChange={(e)=>handlerFile(e.target.files)}></input>
                    <p className="font-medium text-gray-900">Click to upload <span className="text-gray-500 font-normal">or drag and drop</span></p>
                    <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG, or PDF</p>
              </div>
             
              }
              </div> 

             <h3 className="font-bold text-lg text-gray-900 mb-4">Project Files</h3>
            { file && file.length > 0? file?.map((blob)=>(
              <div key={blob.fileId} className="space-y-3">
               <FileRow icon={File} name={blob.fileName} size={blob.fileSize} fileId={blob.fileId} link={blob.upload_link} deleFile={()=>handlerDeleFile(blob.fileId)}/>
             </div>
            )): <p className='text-gray-400'>No File Upload</p> }
          </div>)}
          {activeTab=== 'message' &&(
            <div className="bg-white p-6 rounded-b-xl border border-gray-200 border-t-0 shadow-sm min-h-[500px]">
              <Chat/>
            </div>
          )}
           {activeTab=== 'overview' &&(
            <div className="bg-white p-6 rounded-b-xl border border-gray-200 border-t-0 shadow-sm min-h-[500px]">
              <h2>from Project Overview</h2>
            </div>
          )}
        </div>
        {/* delete project zone */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="block justify-between items-center mb-2">
              <span className="font-medium text-red-900">Danger Zone</span>
              <p className='text-sm text-gray-400'>Note: There is no backup to restore deleted project, if the project is deleted it is gone forever.</p>
              <button onClick={()=>setIsDeleteCard(true)} className="px-4 py-2.5 my-2 w-full text-center cursor-pointer rounded-xl text-sm font-medium text-white bg-red-600 hover:bg-red-700 shadow-sm shadow-red-200 dark:shadow-none transition-colors"
                >Delete Project</button>
            </div>
           
          </div>
      </div>
      <CreateProjectModal isOpen={isModalOpen} onClose={()=> {setIsModalOpen(false); setReLoad(true)}}/>
      <DeleteConfirmation
        isOpen={isDeleteCard}
        onClose={() => setIsDeleteCard(false)}
        onConfirm={()=>handlerDeleteProject(project?.projectId)}
        title={project?.projectName}
        description="Are you sure you want to delete this project? All associated tasks and files will be permanently removed."
      />
    </div>
  );
};

export default ProjectDetails;