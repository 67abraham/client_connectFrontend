import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

import { 
  FileText, 
  CreditCard, 
  Send, 
  MessageSquare, 
  User, 
  CheckCircle2,
  Clock,
  Lock,
  Download,
  Check
} from 'lucide-react';
import { type Files, type Invoice, type Message } from '../types/types';
import { Client } from '@stomp/stompjs';
import SockJs from 'sockjs-client'
import toast from 'react-hot-toast';
import axios from 'axios';
import { Link } from 'react-router-dom';




export const PaymentPreview: React.FC = () => {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [conn, setConn]= useState(false)
  const [clickBtn, setClickBtn]=useState(false)

  const [data, setData]=useState<Files>()
  const [invoice, setInvoice]=useState<Invoice>()
  const stompClient = useRef<Client | null>(null)
  const [paymentSuccess, setPaymentSuccess]= useState(false)

  const baseUrl = import.meta.env.VITE_BASE_FILE_URL;



  //open websocket connection

  const handlerConnect = ()=>{
    setClickBtn(true)
    
    const sessionData= sessionStorage.getItem('session_data')
    if(!sessionData) return;
    const pared = JSON.parse(sessionData)
    console.log(pared.chatData.sessionId)

    const client = new Client({
      webSocketFactory: ()=> new SockJs("http://localhost:8080/ws"),

      connectHeaders :{
        clientSessionId: `${pared.chatData.sessionId}`
      },

      debug: str => console.log(str),

      reconnectDelay: 5000,

      onConnect:()=>{
        toast.success("Connected",{position: "top-left"});
        const pub = stompClient.current;
        if(pub){
            pub.subscribe('/user/queue/message', (message)=>{
            sessionStorage.setItem('msg', message.body)
            setMessages(prev => [...prev, JSON.parse(message.body)])
            console.log(message.body)
          })
          setClickBtn(false)
          setConn(true)
        }
        
      },


      onStompError(frame) {
        console.error("Broker Error:", frame.headers)
        setConn(false)
        setClickBtn(false)
      },

      onWebSocketError:(err)=>{
        console.log("webSocket Error:", err)
      }


    
    })
  
    stompClient.current = client   
    client.activate();
      
    
  }

   

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    const sessionData= sessionStorage.getItem('session_data')
    if(!sessionData) return;
    const pared = JSON.parse(sessionData)

    if (!newMessage.trim()) return;

    const sendMessage: Message = {
      ids: Math.random().toString(),
      from: `${pared.chatData.sessionId}`,
      to: '',
      content: newMessage,
      timestamp: new Date(),
    };

    console.log(sendMessage)

     if(sendMessage && stompClient.current){
      console.log('resendPrint',sendMessage)
        stompClient.current.publish({destination: '/app/chat/project', body: JSON.stringify(sendMessage)})
      }

     setMessages(prev => [...prev, sendMessage]);
    setNewMessage('');

  };



  const makePayment= async()=>{

    const payData = {
      'fileId': data?.fileId,
      'amount_paid': invoice?.amount
    }

    try{

      
      if(payData){
        const result  = await axios.post(`${baseUrl}/payment/create_payment`, payData)
        if(result.data.sessionLink){
          console.log(result.data)
          window.location.href=`${result.data.sessionLink}`
          toast.success(`payment is ready`)
        }else{

          toast.error(`Server Error: Please Try again`, {position:"top-left"})
        }

        
      }

    }catch(err){
      console.log("error:", err)
    }

  }

  const getUpdateInvoice = async(id:number)=>{
    console.log(id)

     try{
        const result  = await axios.get(`${baseUrl}/invoice/get_invoice?id=${id}`)
        if(result.data){
          setInvoice(result.data)
          console.log(result.data)
        }

        if(result.data.status === 'PAID'){
          setPaymentSuccess(true)
        }else{

          setPaymentSuccess(false)
        }



      

    }catch(err){
      console.log("error:", err)
    }

  }

  useEffect(()=>{
        const getAllData= sessionStorage.getItem('session_data')
        if(getAllData){
            const parsed = JSON.parse(getAllData)
            setInvoice(parsed.files.invoice)
            setData(parsed.files)
            getUpdateInvoice(parsed.files.invoice.invoiceId)
        }
  },[])


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Account Verified</h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-lg ml-13">
            Welcome! Review your project deliverables and complete your payment below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: File Details & Payment (Takes up 2/3 width on large screens) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* File Preview Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Project Deliverables</h2>
                
                {/* File Item */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 dark:text-white line-clamp-1">
                        {data?.fileName}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mt-1">
                        <span>{data?.fileSize} MB</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                        <span>{data?.fileName.substring(data.fileName.lastIndexOf('.')+1)}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                        <span>Uploaded Today</span>
                      </div>
                    </div>
                  </div>
                  {paymentSuccess ? <Link to={`${data?.upload_link}`}><button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors w-full sm:w-auto justify-center">
                    <Download className="w-4 h-4" />
                    Download
                  </button></Link>: <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors w-full sm:w-auto justify-center">
                    <Lock className="w-4 h-4" />
                    Download
                  </button>}
                </div>
              </div>

              {/* Payment Section */}
              <div className="p-6 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total Amount Due</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-slate-900 dark:text-white">${invoice?.amount}.00</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">USD</span>
                    </div>
                  </div>
                  {paymentSuccess ? <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg  transition-colors w-full sm:w-auto justify-center">
                    <Check className="w-4 h-4" />
                    Payment Successful
                  </button>:<button onClick={makePayment} className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-hover text-white font-medium rounded-xl shadow-sm shadow-primary/25 transition-all hover:shadow-md hover:-translate-y-0.5">
                    <CreditCard className="w-5 h-5" />
                    Checkout Payment
                  </button>}
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Clock className="w-4 h-4" />
                  <span>Payment is securely processed via Stripe. Funds will be held in escrow until final approval.</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Chatbox (Takes up 1/3 width on large screens) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-[600px]">
              
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Project Discussion</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Make commitments or ask questions</p>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {Array.isArray(messages) && messages.map(msg => (
                  <div 
                    key={msg.ids} 
                    className={`flex gap-3 ${msg.from.includes("USER") ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.from.includes('USER') 
                        ? 'bg-primary/10 text-primary' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}>
                      <User className="w-4 h-4" />
                    </div>
                    <div className={`max-w-[75%] ${msg.from.includes('USER') ? 'text-right' : 'text-left'}`}>
                      <div className={`inline-block p-3 rounded-2xl text-sm ${
                        msg.from.includes('CLIENT')
                          ? 'bg-primary text-white rounded-tr-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-sm'
                      }`}>
                        {msg.content}
                      </div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block px-1">
                        {/* {Date() timestamp([], { hour: '2-digit', minute: '2-digit' })} */}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 rounded-b-2xl">
                {conn ? <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    //onKeyDown={(e)=> {e.preventDefault(); if(e.key === 'Enter'){handleSendMessage(e)}}}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 dark:text-white"
                  />
                  <button 
                    type="submit"
                    disabled={!newMessage.trim()}
                    onClick={handleSendMessage}
                    className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center flex-shrink-0 hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </form>: clickBtn ? <h2 className="flex gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors w-full sm:w-auto justify-center">Establishing Connection, Please wait</h2> : <button className="cursor-pointer flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors w-full sm:w-auto justify-center" onClick={handlerConnect}>Start Messaging</button> }
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

