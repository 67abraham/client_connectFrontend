export interface CreProject {
  projectName: string;
  description:string,
  dueDate?: string;
  budget?: string;
}

export interface ReProject{
    projectId:string
    projectName:string
    status:string
    description:string
    dateCreated:string
    client:Client[]

}



export interface Client {
  clientId: string;
  name: string;
  email: string;
  contact_info: string;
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

export interface UserPrincipal{
  token:string,
  name:string,
  email:string,
  role:string
}