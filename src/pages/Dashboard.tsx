import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, UserPlus, Clock, DollarSign, File, MessageSquare, CheckCircle } from 'lucide-react';

const QuickActionCard = ({ icon: Icon, label, color, onClick }: { icon: any; label: string; color: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center gap-4 group"
  >
    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color} text-white group-hover:scale-110 transition-transform`}>
      <Icon size={24} />
    </div>
    <span className={`font-semibold text-white px-4 py-2 rounded-lg text-sm w-full ${color.replace('bg-opacity-20', '').replace('text-', 'bg-')}`}>
      {label}
    </span>
  </button>
);

const ActivityItem = ({ icon: Icon, color, title, time, meta, action }: any) => (
  <div className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0">
    <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${color} bg-opacity-10`}>
      <Icon size={20} className={color.replace('bg-', 'text-')} />
    </div>
    <div className="flex-1">
      <p className="text-gray-800 text-sm">{title}</p>
      <p className="text-xs text-gray-400 mt-1">{time}</p>
    </div>
    {meta && <span className="font-semibold text-primary text-sm">{meta}</span>}
    {action && (
      <button className="text-xs font-medium text-blue-600 hover:text-blue-700">
        {action}
      </button>
    )}
  </div>
);

const DashboardHome: React.FC = () => {
  const navigate = useNavigate();


  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
           <h1 className="text-3xl font-bold text-gray-900">Welcome back, Alex!</h1>
           <p className="text-gray-500 mt-1">Here's a summary of your recent activity and projects.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
             <FileText size={18} /> Export
          </button>
          <button 
             onClick={() => navigate('/app/projects')}
             className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors flex items-center gap-2 shadow-sm"
          >
             <Plus size={18} /> Create New Project
          </button>
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
             <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
               <Plus size={24} />
             </div>
             <button onClick={() => navigate('/app/projects')} className="w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-medium transition-colors">Create Project</button>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
             <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
               <FileText size={24} />
             </div>
             <button onClick={() => navigate('/app/invoices/new')} className="w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-medium transition-colors">Send Invoice</button>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
             <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
               <UserPlus size={24} />
             </div>
             <button className="w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-medium transition-colors">Add New Client</button>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
             <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
               <Clock size={24} />
             </div>
             <button className="w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-medium transition-colors">Track Time</button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <ActivityItem 
             icon={DollarSign} 
             color="bg-green-500" 
             title={<span>Invoice <b>#INV-2024-078</b> for Project Alpha was paid by Innovate Inc.</span>}
             time="2 hours ago"
             meta="+$2,500.00"
          />
          <ActivityItem 
             icon={File} 
             color="bg-blue-500" 
             title={<span>TechCorp uploaded <b>new design assets</b> to Project Phoenix.</span>}
             time="Yesterday at 4:30 PM"
             action="View Files"
          />
          <ActivityItem 
             icon={MessageSquare} 
             color="bg-orange-500" 
             title={<span>You have a new message from <b>Sarah Jenkins</b> regarding the project brief.</span>}
             time="3 days ago"
             action="Reply"
          />
          <ActivityItem 
             icon={CheckCircle} 
             color="bg-red-500" 
             title={<span>Task <b>"Finalize UI Mockups"</b> for Project Delta is due tomorrow.</span>}
             time="Due: June 28, 2024"
             action="View Task"
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;