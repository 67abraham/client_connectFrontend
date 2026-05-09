import React, { useEffect, useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Folder, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Bell, 
} from 'lucide-react';
import axios from 'axios';
import { getUserPri } from '../types/UserPrincipal';

const SidebarItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-1 ${
        isActive
          ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-500'
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`
    }
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </NavLink>
);


const DashboardLayout: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser]=useState({token:'', email:'', name:'', role:'', title: ''});
  const baseUrl = import.meta.env.VITE_BASE_UPDATE_URL

  function handlerlogout ()
{
  sessionStorage.removeItem('user')
  sessionStorage.removeItem('projectId')
  navigate("/")
}


const handlerFewUserData= async()=>{
    try{
      const result = await axios.get(`${baseUrl}/user_small_data`, {headers:{
        Authorization:"Bearer "+getUserPri()?.token, 
        "Content-Type":"application/json" 
      }})

      if(result.data){
         setUser({...user, title: result.data.title})
      }

    }catch(err){
      console.log(err)
    }

  }
  useEffect(()=>{
    try{
      const getToken = sessionStorage.getItem("user")
      if(getToken === null){
        navigate("/login")
      }
      const par = JSON.parse(getToken || "");
      if(!par.token){
        navigate("/login")
      }

      setUser(par)
    }catch(err){
      console.log("Error: ", err)
      navigate("/login")

    }

    handlerFewUserData()
    
  },[])

 

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-sidebar text-white flex flex-col fixed h-full z-20 overflow-y-auto">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-white">L</div>
          <span className="text-xl font-bold tracking-tight">ClientConnect</span>
        </div>

        <div className="px-4 py-2 mb-4">
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
             <img src="https://picsum.photos/40/40?random=1" alt="User" className="w-10 h-10 rounded-full object-cover" />
             <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate">{user?.name}</p>
                <p className="text-xs text-gray-400 truncate">{user?.title || "Freelance Designer"}</p>
             </div>
          </div>
        </div>

        <nav className="flex-1 px-4">
          <SidebarItem to="/app/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem to="/app/projects" icon={Folder} label="Projects" />
        </nav>

        <div className="px-4 py-6 border-t border-gray-800">
          <SidebarItem to="/app/user/setting" icon={Settings} label="Settings" />
          <button className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors w-full text-left">
            <HelpCircle size={20} />
            <span className="font-medium">Help Center</span>
          </button>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 transition-colors w-full text-left mt-2"
          >
            <LogOut size={20} />
            <span className="font-medium" onClick={handlerlogout}>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
           <div className="text-gray-400 text-sm">
             {/* Breadcrumbs placeholder or page title logic could go here */}
           </div>
           <div className="flex items-center gap-4">
             <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full relative">
               <Bell size={20} />
               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
             </button>
             <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
               <img src="https://picsum.photos/40/40?random=1" alt="Profile" className="w-8 h-8 rounded-full" />
               <div className="hidden md:block text-right">
                 <p className="text-sm font-semibold text-gray-700 leading-none">{user.name}</p>
                 <p className="text-xs text-gray-500 leading-none mt-1">{user.title || "Freelancer"}</p>
               </div>
             </div>
           </div>
        </header>

        <div className="p-8 flex-1 overflow-y-auto">
          <Outlet />
        </div>
        
        <footer className="px-8 py-6 text-center text-xs text-gray-400 border-t border-gray-200 mt-auto">
          &copy; 2024 ClientConnect. All rights reserved.
        </footer>
      </main>
    </div>
  );
};

export default DashboardLayout;