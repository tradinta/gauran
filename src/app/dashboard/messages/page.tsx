'use client';

import React from 'react';
import {
  Search,
  Archive,
  Edit,
  MoreVertical,
  Paperclip,
  Send,
} from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const CONVERSATIONS = [
  {
    id: 1,
    name: 'Jemo the Don',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100',
    lastMessage: "Sounds good, I'll get the draft over by EOD.",
    time: '5m ago',
    unread: 0,
    active: true,
  },
  {
    id: 2,
    name: 'Nadia Fitness',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
    lastMessage: 'Here is the revised storyboard. Let me know what you think!',
    time: '1h ago',
    unread: 2,
    active: false,
  },
  {
    id: 3,
    name: 'Tech Trev',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    lastMessage: 'Payment confirmed. Thanks!',
    time: '3h ago',
    unread: 0,
    active: false,
  },
];

const MESSAGES = [
    { id: 1, sender: 'Jemo the Don', text: "Hey Alex, just confirming the deliverables for the 'Soko Freshi' campaign. It's 1 Reel and 3 stories, correct?", time: "10:30 AM" },
    { id: 2, sender: 'Alex K.', text: "That's right, Jemo! Looking forward to seeing the content.", time: "10:32 AM", isMe: true },
    { id: 3, sender: 'Jemo the Don', text: "Perfect. I'm filming tomorrow. I should have the draft ready for your review by Friday EOD.", time: "10:33 AM" },
    { id: 4, sender: 'Alex K.', text: "Sounds good, I'll get the draft over by EOD.", time: "10:35 AM", isMe: true },
]

export default function DashboardMessagesPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8 shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white">Messages</h2>
          <p className="text-sm text-slate-400">
            Communicate with your creators directly.
          </p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 min-h-0">
        {/* Conversations List */}
        <div className="md:col-span-1 lg:col-span-1 bg-slate-900/40 border border-white/5 rounded-2xl p-4 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">Conversations</h3>
            <Button variant="ghost" size="icon" className="text-slate-400">
              <Edit size={16} />
            </Button>
          </div>
          <div className="relative mb-4">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              size={16}
            />
            <Input
              type="text"
              placeholder="Search messages..."
              className="w-full bg-slate-800/50 border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500/50"
            />
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto pr-1 -mr-2 scrollbar-thin scrollbar-thumb-white/10">
            {CONVERSATIONS.map(convo => (
              <div
                key={convo.id}
                className={cn(
                  'p-3 rounded-lg cursor-pointer transition-colors',
                  convo.active
                    ? 'bg-indigo-600/20 border border-indigo-500/30'
                    : 'hover:bg-slate-800/50 border border-transparent'
                )}
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={`${convo.avatar}&fit=crop&q=80`}
                    alt={convo.name}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-white text-sm truncate">
                        {convo.name}
                      </h4>
                      <p className="text-xs text-slate-500 shrink-0">
                        {convo.time}
                      </p>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-xs text-slate-400 truncate">
                        {convo.lastMessage}
                      </p>
                      {convo.unread > 0 && (
                        <Badge className="bg-indigo-500 text-white shrink-0">
                          {convo.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" className="mt-4 text-slate-400 w-full">
            <Archive size={14} className="mr-2" />
            Archived
          </Button>
        </div>

        {/* Message View */}
        <div className="md:col-span-2 lg:col-span-3 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col">
           {/* Header */}
            <div className="p-4 border-b border-white/5 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                    <Image src={`${CONVERSATIONS[0].avatar}&fit=crop&q=80`} alt="Jemo" width={40} height={40} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                        <h3 className="font-bold text-white">{CONVERSATIONS[0].name}</h3>
                        <p className="text-xs text-emerald-400 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Online</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="text-slate-400">
                    <MoreVertical size={16} />
                </Button>
            </div>
            {/* Messages */}
            <div className="flex-1 p-6 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10">
                {MESSAGES.map(msg => (
                    <div key={msg.id} className={cn("flex items-end gap-3", msg.isMe && "flex-row-reverse")}>
                        <Image src={msg.isMe ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" : CONVERSATIONS[0].avatar} alt="avatar" width={32} height={32} className="w-8 h-8 rounded-full object-cover"/>
                        <div className={cn("max-w-md p-3 rounded-2xl", msg.isMe ? "bg-indigo-600 text-white rounded-br-none" : "bg-slate-800 text-slate-200 rounded-bl-none")}>
                            <p className="text-sm">{msg.text}</p>
                        </div>
                        <p className="text-xs text-slate-500">{msg.time}</p>
                    </div>
                ))}
            </div>
            {/* Input */}
            <div className="p-4 border-t border-white/5 mt-auto shrink-0">
                <div className="relative">
                    <Input placeholder="Type your message..." className="bg-slate-800/50 border-white/10 rounded-lg py-6 pl-4 pr-24"/>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="text-slate-400"><Paperclip size={18}/></Button>
                        <Button className="bg-indigo-600 hover:bg-indigo-500 rounded-md"><Send size={16}/></Button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
