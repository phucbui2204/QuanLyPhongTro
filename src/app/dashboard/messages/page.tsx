"use client";

import { useState } from "react";
import { 
  Search, 
  MoreVertical, 
  Send, 
  Image as ImageIcon, 
  Smile, 
  Paperclip,
  Phone,
  Video,
  Info,
  Circle
} from "lucide-react";
import { cn } from "@/lib/utils";

const CONVERSATIONS = [
  {
    id: 1,
    name: "Lê Anh Tuấn",
    avatar: "T",
    lastMessage: "Chào bạn, phòng còn trống không?",
    time: "10:30 AM",
    unread: 2,
    online: true,
    property: "Phòng trọ K300 Cộng Hòa"
  },
  {
    id: 2,
    name: "Trần Thị Ngọc",
    avatar: "N",
    lastMessage: "Ok mình sẽ qua xem phòng vào chiều nay.",
    time: "Yesterday",
    unread: 0,
    online: false,
    property: "Căn hộ mini Quận 7"
  },
  {
    id: 3,
    name: "Hoàng Phúc",
    avatar: "P",
    lastMessage: "Đã gửi một hình ảnh",
    time: "2 days ago",
    unread: 0,
    online: true,
    property: "Ký túc xá Quận 5"
  }
];

const MESSAGES = [
  { id: 1, sender: "them", text: "Chào bạn, mình thấy tin đăng phòng trọ K300 Cộng Hòa của bạn.", time: "10:25 AM" },
  { id: 2, sender: "them", text: "Phòng này còn trống không ạ? Và có chỗ để xe máy không?", time: "10:26 AM" },
  { id: 3, sender: "me", text: "Chào Tuấn, phòng đó vẫn còn trống nhé bạn.", time: "10:28 AM" },
  { id: 4, sender: "me", text: "Dưới nhà có hầm để xe rộng rãi, bảo vệ 24/24 nên bạn yên tâm.", time: "10:28 AM" },
  { id: 5, sender: "them", text: "Tuyệt quá, chiều nay khoảng 5h mình qua xem được không?", time: "10:30 AM" },
];

export default function MessagesPage() {
  const [activeChat, setActiveChat] = useState(CONVERSATIONS[0]);
  const [messageText, setMessageText] = useState("");

  return (
    <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl flex h-[700px] overflow-hidden">
      {/* List Conversations */}
      <div className="w-full md:w-[350px] border-r border-slate-50 flex flex-col shrink-0">
         <div className="p-6 border-b border-slate-50">
            <h2 className="text-xl font-black text-slate-800 font-outfit uppercase tracking-tight mb-4">Tin nhắn</h2>
            <div className="relative">
               <input 
                 type="text" 
                 placeholder="Tìm kiếm hội thoại..."
                 className="w-full bg-slate-50 rounded-2xl py-3 pl-10 pr-4 text-[13px] border border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none font-medium"
               />
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>
         </div>
         
         <div className="flex-1 overflow-y-auto no-scrollbar">
            {CONVERSATIONS.map((conv) => (
              <button 
                key={conv.id}
                onClick={() => setActiveChat(conv)}
                className={cn(
                  "w-full p-4 flex gap-4 transition-all hover:bg-slate-50 border-l-4",
                  activeChat.id === conv.id ? "bg-blue-50/50 border-blue-500" : "border-transparent"
                )}
              >
                 <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-600 shadow-sm">
                       {conv.avatar}
                    </div>
                    {conv.online && <Circle className="absolute -bottom-1 -right-1 w-4 h-4 fill-emerald-500 text-white" />}
                 </div>
                 <div className="flex-1 text-left min-w-0">
                    <div className="flex justify-between items-start mb-1">
                       <h4 className="text-[14px] font-black text-slate-800 truncate">{conv.name}</h4>
                       <span className="text-[10px] font-bold text-slate-400 uppercase">{conv.time}</span>
                    </div>
                    <p className="text-[12px] text-slate-500 line-clamp-1 mb-1">{conv.lastMessage}</p>
                    <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase tracking-tighter">
                       {conv.property}
                    </span>
                 </div>
                 {conv.unread > 0 && (
                   <div className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-[10px] font-black shadow-lg shadow-blue-200">
                      {conv.unread}
                   </div>
                 )}
              </button>
            ))}
         </div>
      </div>

      {/* Chat Windows */}
      <div className="hidden md:flex flex-1 flex-col bg-slate-50/30">
         {/* Chat Header */}
         <div className="p-4 bg-white border-b border-slate-50 flex items-center justify-between z-10">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-black">
                  {activeChat.avatar}
               </div>
               <div>
                  <h3 className="text-[14px] font-black text-slate-800">{activeChat.name}</h3>
                  <p className="text-[11px] font-bold text-emerald-500 flex items-center gap-1 uppercase tracking-widest">
                     <Circle className="w-2 h-2 fill-emerald-500" /> Trực tuyến
                  </p>
               </div>
            </div>
            <div className="flex items-center gap-2">
               <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"><Phone className="w-4 h-4" /></button>
               <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"><Video className="w-4 h-4" /></button>
               <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"><Info className="w-4 h-4" /></button>
               <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"><MoreVertical className="w-4 h-4" /></button>
            </div>
         </div>

         {/* Messages Area */}
         <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
            <div className="flex justify-center">
               <span className="bg-white border border-slate-100 px-4 py-1.5 rounded-full text-[11px] font-black text-slate-400 uppercase tracking-widest shadow-sm">Thứ Hai, 29 Tháng 3</span>
            </div>

            {MESSAGES.map((msg) => (
              <div key={msg.id} className={cn(
                "flex flex-col",
                msg.sender === "me" ? "items-end" : "items-start"
              )}>
                 <div className={cn(
                   "max-w-[80%] p-4 rounded-3xl text-[14px] leading-relaxed font-medium shadow-sm",
                   msg.sender === "me" 
                    ? "bg-blue-600 text-white rounded-tr-none" 
                    : "bg-white text-slate-700 rounded-tl-none border border-slate-100"
                 )}>
                    {msg.text}
                 </div>
                 <span className="text-[10px] font-bold text-slate-400 mt-2 px-1 uppercase">{msg.time}</span>
              </div>
            ))}
         </div>

         {/* Chat Input */}
         <div className="p-4 bg-white border-t border-slate-50">
            <div className="bg-slate-50 rounded-2xl p-2 flex items-center gap-2">
               <div className="flex items-center">
                  <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><ImageIcon className="w-5 h-5" /></button>
                  <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><Paperclip className="w-5 h-5" /></button>
                  <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors"><Smile className="w-5 h-5" /></button>
               </div>
               <input 
                 type="text" 
                 value={messageText}
                 onChange={(e) => setMessageText(e.target.value)}
                 placeholder="Nhập tin nhắn..."
                 className="flex-1 bg-transparent border-none outline-none text-[14px] font-medium text-slate-700 px-2"
                 onKeyPress={(e) => e.key === 'Enter' && setMessageText('')}
               />
               <button 
                 onClick={() => setMessageText('')}
                 className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 hover:scale-105 active:scale-95 transition-all"
               >
                  <Send className="w-5 h-5 fill-white" />
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
