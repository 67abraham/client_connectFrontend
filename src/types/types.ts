export interface Project {
  id: string;
  name: string;
  client: string;
  status: 'Active' | 'Pending' | 'Completed';
  updatedAt: string;
  startDate?: string;
  dueDate?: string;
  budget?: string;
  progress?: number;
}

export interface ReProject{
    projectId:string
    projectName:string
    status:string
    description:string
    dateCreated:string
    client:[]

}

export interface Client {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  company?: string;
}

export interface Activity {
  id: string;
  type: 'invoice' | 'upload' | 'message' | 'task';
  content: string;
  timestamp: string;
  meta?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  qty: number;
  price: number;
}

export interface FileItem {
  id: string;
  name: string;
  size: string;
  type: string;
  status: 'Unlocked' | 'Locked';
}


export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}