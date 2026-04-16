import { Send, User } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react'
import SockJS from 'sockjs-client';
import { Client as Clients } from '@stomp/stompjs';
import type { Message } from '../types/types';
import { getUserPri } from '../types/UserPrincipal';
import toast from 'react-hot-toast';

const DEFAULT_MESSAGE: Message= {
    ids:'',
  from: '',
  to: '',
  content: '',
  timestamp: Date().toString
}
export const Chat = () => {
    const [newMessage, setNewMessage] = useState('');
    const stompClient = useRef<Clients | null>(null)
    const [messages, setMessages] = useState<Message[]>([]);
    const [conn, setConn]= useState(false)
    const [clickBtn, setClickBtn]=useState(false)

   


    const handlerConnect = ()=>{
        setClickBtn(true)
        
        const client = new Clients({
                webSocketFactory: ()=> new SockJS("http://localhost:8080/ws"),
                
                connectHeaders: {
                   ProjectId : `${sessionStorage.getItem('projectId')}` 
                },

                debug: str => console.log(str),
        
                reconnectDelay: 5000,
        
                onConnect:()=>{
                       toast.success("Connected",{position: "top-left"});
                       const pub = stompClient.current;
                       if(pub){
                         pub.subscribe('/user/queue/message', (message)=>{
                         sessionStorage.setItem("msg", message.body)
                         //const msgDatas = JSON.parse(message.body)
                         setMessages(prev=>[...prev, JSON.parse(message.body)])
                         console.log(message.body)
                       })
                        setClickBtn(false)
                        setConn(true)

                       }
               
                },

                onWebSocketError(frame){
                    console.log(frame)
                },
        
                onStompError(frame){
                    console.log("Error:", frame.headers)
                    setConn(false)
                    setClickBtn(false)
                    toast.error("Error Trying to connect")
                }
        
        
        
            })

        stompClient.current = client
        client.activate()
    }


   

    const handleSendMessage = (e: React.FormEvent) => {
        const to = sessionStorage.getItem('msg')
      e.preventDefault();
         if (newMessage.trim() && to !== null){
            const pared = JSON.parse(to);

            const sendMessage: Message = {
            ids: Math.random().toString(),
            from: `USER_`,
            to: `${pared.from}`,
            content: newMessage,
            timestamp: new Date(),
            };
     
     
          if(sendMessage && stompClient.current){
            console.log('resend', sendMessage)
             stompClient.current.publish({destination: '/app/chat/project', body: JSON.stringify(sendMessage)})
           }
     
         setMessages(prev => [...prev, sendMessage]);
         setNewMessage('');
         }
       
    }; 

     useEffect(()=>{
        handlerConnect()
    },[])


  return (
    <div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-[500px]">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {Array.isArray(messages) && messages.map((msg, index) => (
                            <div 
                                key={index} 
                                className={`flex gap-3 ${msg.from.includes("CLIENT") ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                                      msg.from.includes('CLIENT') 
                                                        ? 'bg-primary/10 text-primary' 
                                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                                    }`}>
                                                      <User className="w-4 h-4" />
                                 </div>
                               <div className={`max-w-[75%] ${msg.from.includes('CLIENT') ? 'text-right' : 'text-left'}`}>
                      <div className={`inline-block p-3 rounded-2xl text-sm ${
                        msg.from.includes('CLIENT')
                          ? 'bg-primary text-white rounded-tr-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-sm'
                      }`}>
                        {msg.content}
                      </div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block px-1">
                        {/* {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} */}
                      </span>
                    </div>
                                
                            </div>
                            ))}
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 rounded-b-2xl">
                    {conn ? <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                        type="text"
                        value={newMessage}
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

    </div>
  )
}
