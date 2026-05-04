

export interface CreProject {
  projectName: string;
  description:string,
  dueDate: string;
  budget: string;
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


export interface Files {
  fileId: string;
  fileName: string;
  upload_link: string;
  fileSize: string;
  dateCreated: string;
  is_watermarked: boolean
}

export interface uploadFiles {
  fileName: string;
  projectId: string | null;
  fileSize: string;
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

export interface SingleProject{
   projectId:string
    projectName:string
    status:string
    description:string
    dateCreated:string
    dueDate: string;
     budget: string;
    client:Client[]
    files:Files[]

}

export interface UserInvite{
  name: string,
  projectName:string

}

export interface Invoice{
  amount:string,
  currency:string,
  datedCrated:string
  invoiceId:string
  invoiceNumber:string
  payment:string
  status:string
  stripe_invoice_id:string

}

export interface Message {
  ids: string;
  from: string;
  to: string;
  content: string;
  timestamp: Date;
}


export interface User{
  email:string | null,
  title:string,
  oldPassword:string,
  newPassword:string
  aboutYou:string
}