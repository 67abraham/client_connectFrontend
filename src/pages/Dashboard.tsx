import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, FileText, UserPlus, Folder } from "lucide-react";
import axios from "axios";
import { type ReProject } from "../types/types";

const ActivityItem = ({
  icon: Icon,
  color,
  title,
  time,
  meta,
  action,
  key,
}: any) => (
  <div
    key={key}
    className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
  >
    <div
      className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${color} bg-opacity-10`}
    >
      <Icon size={20} className={`${color}`} />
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
  const [userName, setUserName] = useState();
  const [proj, setProj] = useState<ReProject[]>([]);
  const [msg, setMsg] = useState("");

  const baseUrl = import.meta.env.VITE_BASE_PROJECT_URL;

  const getRecentProject = async (token: string) => {
    setMsg("Loading Project....");
    try {
      const result = await axios.get<ReProject[]>(
        `${baseUrl}/get_recent_project`,
        {
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json",
          },
        },
      );

      if (result.data.length > 0) {
        setProj(result.data);
        setMsg("");
      } else {
        setMsg("No Recent Project for this Month");
      }
    } catch (err) {
      setMsg("");
      console.log("Error:", err);
    }
  };

  function getRandomColor() {
    const niceColors = [
      "bg-indigo-200",
      "bg-blue-200",
      "bg-sky-200",
      "bg-emerald-200",
      "bg-teal-200",
      "bg-cyan-200",
      "bg-violet-200",
      "bg-purple-200",
      "bg-pink-200",
      "bg-rose-200",
      "bg-amber-200",
      "bg-orange-200",
    ];

    return niceColors[Math.floor(Math.random() * niceColors.length)];
  }

  useEffect(() => {
    const getUser = sessionStorage.getItem("user");
    if (getUser) {
      const parse = JSON.parse(getUser);
      const getFirstName = parse.name.split(" ")[0];
      setUserName(getFirstName);
      getRecentProject(parse.token);
    }
    console.log("i was here")
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {userName}!
          </h1>
          <p className="text-gray-500 mt-1">
            Here's a summary of your recent activity and projects.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/app/projects")}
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
            <button
              onClick={() => navigate("/app/projects")}
              className="w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-medium transition-colors"
            >
              Create Project
            </button>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <FileText size={24} />
            </div>
            <button
              onClick={() => navigate("/app/invoices/new")}
              className="w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-medium transition-colors"
            >
              Send Invoice
            </button>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <UserPlus size={24} />
            </div>
            <button className="w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-medium transition-colors">
              Add New Client
            </button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Recent Activity
        </h2>
        <h2 className="text-gray-500 mt-1">{msg}</h2>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          {proj.map((data) => (
            <ActivityItem
              key={data.projectId}
              icon={Folder}
              color={`${getRandomColor()}`}
              title={
                <span>
                  <b>{data.projectName}</b>
                  <br />
                  {data.description}{" "}
                </span>
              }
              time={data.dateCreated}
              meta={data.status}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
