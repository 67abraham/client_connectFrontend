import { Send, User } from 'lucide-react';
import React, { useState } from 'react'

interface Message {
  id: string;
  sender: 'client' | 'freelancer';
  text: string;
  timestamp: Date;
}

export const Chat = () => {
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
          id: '1',
          sender: 'freelancer',
          text: 'Hi! I have uploaded the final deliverables for your review. Please let me know if everything looks good, or if you have any final commitments before we wrap up.',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        }
      ]);
      const [conn, setConn]= useState(false)
        const [clickBtn, setClickBtn]=useState(false)

    const handlerConnect = async()=>{
    setClickBtn(true)
    //const stompClient = Stom
    //
  }

    const handleSendMessage = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newMessage.trim()) return;
  
      const message: Message = {
        id: Date.now().toString(),
        sender: 'client',
        text: newMessage,
        timestamp: new Date(),
      };
  
      setMessages([...messages, message]);
      setNewMessage('');
    }; 


  return (
    <div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-[500px]">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((msg) => (
                            <div 
                                key={msg.id} 
                                className={`flex gap-3 ${msg.sender === 'client' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                msg.sender.includes('client') 
                                    ? 'bg-primary/10 text-primary' 
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                }`}>
                                <User className="w-4 h-4" />
                                </div>
                                <div className={`max-w-[75%] ${msg.sender.includes('client') ? 'text-right' : 'text-left'}`}>
                                <div className={`inline-block p-3 rounded-2xl text-sm ${
                                    msg.sender === 'client'
                                    ? 'bg-primary text-white rounded-tr-sm'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-sm'
                                }`}>
                                    {msg.text}
                                </div>
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block px-1">
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
