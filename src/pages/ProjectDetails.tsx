import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Mail, Upload, Lock, Unlock, Download, Trash2, FileText, Image, Folder } from 'lucide-react';

const FileRow = ({ icon: Icon, name, size, locked }: any) => (
  <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg hover:shadow-sm transition-shadow group">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
        <Icon size={20} />
      </div>
      <div>
        <p className="font-semibold text-gray-800 text-sm">{name}</p>
        <p className="text-xs text-gray-400">{size}</p>
      </div>
    </div>
    <div className="flex items-center gap-3">
      {locked ? (
        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span> Locked until payment
        </span>
      ) : (
        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Unlocked
        </span>
      )}
      <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-50 transition-colors">
        <Download size={18} />
      </button>
      <button className="p-2 text-gray-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors">
        <Trash2 size={18} />
      </button>
    </div>
  </div>
);

const ProjectDetails: React.FC = () => {
  const { id } = useParams();

  const getSignalProject= async()=>{
    console.log("This is the Project ID:", id)
  }


  useEffect(()=>{
    getSignalProject()
  })

  return (
    <div className="max-w-7xl mx-auto pb-10">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Website Redesign Project</h1>
          <div className="flex items-center gap-2 mt-2">
             <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
             <span className="text-yellow-600 font-medium">In Progress</span>
          </div>
        </div>
        <div className="flex gap-3">
            <Link 
              to={`/app/projects/${id}/share`}
              className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm"
            >
              Share
            </Link>
            <button className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium shadow-sm transition-colors">
              Mark as Complete
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Client Card */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <div className="flex items-center gap-4 mb-6">
               <img src="https://picsum.photos/64/64?random=5" alt="Client" className="w-16 h-16 rounded-full object-cover" />
               <div>
                 <h3 className="font-bold text-lg text-gray-900">Jane Doe</h3>
                 <p className="text-gray-500">Client</p>
               </div>
             </div>
             <button className="w-full py-2.5 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
               <Mail size={18} /> Send Message
             </button>
          </div>

          {/* Project Details */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
             <h3 className="font-bold text-gray-900 mb-4">Project Details</h3>
             <div className="space-y-4">
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-gray-500 text-sm">Start Date</span>
                 <span className="text-gray-900 font-medium text-sm">Oct 1, 2023</span>
               </div>
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-gray-500 text-sm">Due Date</span>
                 <span className="text-gray-900 font-medium text-sm">Dec 31, 2023</span>
               </div>
               <div className="flex justify-between border-b border-gray-50 pb-2">
                 <span className="text-gray-500 text-sm">Budget</span>
                 <span className="text-gray-900 font-medium text-sm">$5,000</span>
               </div>
               <div className="flex justify-between pb-2">
                 <span className="text-gray-500 text-sm">Project ID</span>
                 <span className="text-gray-900 font-medium text-sm">PROJ-12345</span>
               </div>
             </div>
          </div>

          {/* Progress */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-gray-900">Project Progress</span>
              <span className="text-green-500 font-bold">75%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5">
              <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>

        {/* Main Content (Right Column) */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="bg-dark-sidebar text-gray-400 rounded-t-xl overflow-hidden flex text-sm font-medium">
             <button className="px-6 py-4 hover:text-white transition-colors">Overview</button>
             <button className="px-6 py-4 text-white border-b-2 border-primary bg-white/5">Files</button>
             <button className="px-6 py-4 hover:text-white transition-colors">Messages</button>
             <button className="px-6 py-4 hover:text-white transition-colors">Invoice</button>
          </div>

          <div className="bg-white p-6 rounded-b-xl border border-gray-200 border-t-0 shadow-sm min-h-[500px]">
             <h3 className="font-bold text-lg text-gray-900 mb-6">Upload Files</h3>
             
             {/* Upload Area */}
             <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 mb-8 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
               <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                 <Upload size={24} />
               </div>
               <p className="font-medium text-gray-900">Click to upload <span className="text-gray-500 font-normal">or drag and drop</span></p>
               <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG, or PDF (MAX. 10MB)</p>
             </div>

             <h3 className="font-bold text-lg text-gray-900 mb-4">Project Files</h3>
             <div className="space-y-3">
               <FileRow icon={Image} name="Brand_Logo_Final.svg" size="1.2 MB" locked={false} />
               <FileRow icon={FileText} name="Homepage_Wireframes.pdf" size="4.5 MB" locked={true} />
               <FileRow icon={Folder} name="Marketing_Assets.zip" size="8.9 MB" locked={false} />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;