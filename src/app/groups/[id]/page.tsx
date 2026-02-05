
"use client"

import React, { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Send, 
  MessageSquare, 
  Play, 
  Save, 
  Share2, 
  UserPlus,
  Terminal,
  ChevronDown,
  Sparkles,
  Bot,
  X,
  Code2,
  Settings,
  History,
  LayoutDashboard,
  BarChart3
} from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { appAssistance } from "@/ai/flows/ai-chatbot-app-assistance"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"

const mockEditorUsers = [
  { id: 1, name: "Sarah (You)", color: "bg-indigo-500", active: true, contributions: 65 },
  { id: 2, name: "Alex Rivers", color: "bg-amber-500", active: true, contributions: 25 },
  { id: 3, name: "Jamie Fox", color: "bg-emerald-500", active: false, contributions: 10 },
]

export default function GroupEditorPage({ params }: { params: { id: string } }) {
  const [code, setCode] = useState(`// Welcome to CodeCollab Shared Editor
// Start coding together with your team

function helloWorld() {
  console.log("Hello, Team!");
}

// Alex is currently working on line 8...
helloWorld();`)

  const [chatOpen, setChatOpen] = useState(false)
  const [sidebarTab, setSidebarTab] = useState<'chat' | 'stats' | 'members'>('chat')
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Hello! I am your CodeCollab Assistant. How can I help you with your code today?' }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return
    
    const userText = inputMessage
    setMessages(prev => [...prev, { role: 'user', text: userText }])
    setInputMessage('')
    setIsLoading(true)

    try {
      const response = await appAssistance(userText)
      setMessages(prev => [...prev, { role: 'bot', text: response }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Sorry, I'm having trouble connecting right now." }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Editor Header */}
      <header className="h-16 border-b border-border bg-white px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
             <Code2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold">React Performance Pros</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Users className="h-3 w-3" /> {mockEditorUsers.filter(u => u.active).length} Active Now • Advanced
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex -space-x-2 mr-4">
            {mockEditorUsers.map(user => (
              <div 
                key={user.id} 
                className={`h-8 w-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${user.color}`}
                title={user.name}
              >
                {user.name[0]}
              </div>
            ))}
            <button className="h-8 w-8 rounded-full border-2 border-dashed border-muted-foreground/50 bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/80 transition-colors">
              <UserPlus className="h-4 w-4" />
            </button>
          </div>
          
          <Button variant="outline" size="sm" className="h-9" asChild>
            <Link href={`/groups/${params.id}/manage`}><Settings className="mr-2 h-4 w-4" /> Manage</Link>
          </Button>
          <Button variant="default" size="sm" className="h-9 bg-primary">
            <Save className="mr-2 h-4 w-4" /> Save
          </Button>
          <Button size="sm" className="h-9 bg-accent text-accent-foreground hover:bg-accent/90">
            <Play className="mr-2 h-4 w-4" /> Run
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Tabs */}
        <div className="w-12 border-r border-border bg-muted/20 flex flex-col items-center py-4 gap-4">
           <button 
             className={`p-2 rounded-lg transition-colors ${sidebarTab === 'chat' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-muted-foreground'}`}
             onClick={() => { setSidebarTab('chat'); setChatOpen(true); }}
           >
             <Bot className="h-5 w-5" />
           </button>
           <button 
             className={`p-2 rounded-lg transition-colors ${sidebarTab === 'stats' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-muted-foreground'}`}
             onClick={() => { setSidebarTab('stats'); setChatOpen(true); }}
           >
             <BarChart3 className="h-5 w-5" />
           </button>
           <button 
             className={`p-2 rounded-lg transition-colors ${sidebarTab === 'members' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-muted-foreground'}`}
             onClick={() => { setSidebarTab('members'); setChatOpen(true); }}
           >
             <Users className="h-5 w-5" />
           </button>
        </div>

        {/* Code Editor Mockup */}
        <div className="flex-1 flex flex-col bg-[#1e1e1e] relative">
          <div className="h-8 bg-[#252526] flex items-center px-4 gap-4 border-b border-white/5">
             <span className="text-xs text-white/50 flex items-center gap-1 font-medium">
               <span className="h-2 w-2 rounded-full bg-blue-400" /> main.js
             </span>
             <span className="text-xs text-white/20 hover:text-white/40 cursor-pointer">styles.css</span>
          </div>
          <div className="flex-1 p-4 font-code text-sm text-white overflow-auto leading-relaxed">
            <div className="flex gap-4">
              <div className="text-white/20 text-right select-none w-8">
                {Array.from({length: 20}).map((_, i) => (
                  <div key={i}>{i+1}</div>
                ))}
              </div>
              <textarea 
                className="flex-1 bg-transparent border-none outline-none resize-none font-code text-white caret-accent"
                spellCheck={false}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            
            {/* Simulation of others cursors */}
            <div className="absolute top-[200px] left-[150px] pointer-events-none">
               <div className="h-5 w-[1px] bg-amber-500 animate-pulse relative">
                 <div className="absolute top-0 left-0 bg-amber-500 text-black text-[10px] px-1 whitespace-nowrap font-bold rounded-t rounded-br">
                   Alex Rivers
                 </div>
               </div>
            </div>
          </div>
          
          <div className="h-10 bg-[#007acc] text-white px-4 flex items-center justify-between text-xs shrink-0">
             <div className="flex items-center gap-4">
               <span className="flex items-center gap-1"><Terminal className="h-3 w-3" /> master*</span>
               <span>UTF-8</span>
             </div>
             <div className="flex items-center gap-4">
               <span>Spaces: 2</span>
               <span>JavaScript</span>
               <span className="flex items-center gap-1"><ChevronDown className="h-3 w-3" /></span>
             </div>
          </div>
        </div>

        {/* Dynamic Sidebar Content */}
        {chatOpen && (
          <div className="w-80 border-l border-border bg-white flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <header className="p-4 border-b border-border flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-2">
                {sidebarTab === 'chat' && <Bot className="h-5 w-5 text-primary" />}
                {sidebarTab === 'stats' && <BarChart3 className="h-5 w-5 text-primary" />}
                {sidebarTab === 'members' && <Users className="h-5 w-5 text-primary" />}
                <h3 className="font-bold text-primary">
                  {sidebarTab === 'chat' && 'AI Assistant'}
                  {sidebarTab === 'stats' && 'Contributions'}
                  {sidebarTab === 'members' && 'Collaborators'}
                </h3>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setChatOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </header>
            
            <ScrollArea className="flex-1 p-4">
              {sidebarTab === 'chat' && (
                <div className="space-y-4">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                        m.role === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted border border-border'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-muted p-3 rounded-2xl animate-pulse">
                        <Sparkles className="h-4 w-4 text-primary animate-spin" />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {sidebarTab === 'stats' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4" /> Individual Tracking
                    </h4>
                    <div className="space-y-4">
                      {mockEditorUsers.map(user => (
                        <div key={user.id} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">{user.name}</span>
                            <span className="font-bold">{user.contributions}%</span>
                          </div>
                          <Progress value={user.contributions} className={`h-1.5 ${user.id === 1 ? 'bg-primary/20 [&>div]:bg-primary' : user.id === 2 ? 'bg-amber-100 [&>div]:bg-amber-500' : 'bg-emerald-100 [&>div]:bg-emerald-500'}`} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-muted/30">
                    <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
                      <History className="h-4 w-4" /> Activity Feed
                    </h4>
                    <div className="space-y-3">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Today</p>
                      <div className="text-xs border-l-2 border-primary/20 pl-3 py-1 space-y-3">
                        <p><span className="font-bold">Sarah</span> updated <span className="text-primary font-mono">helloWorld()</span></p>
                        <p><span className="font-bold">Alex</span> joined the session</p>
                        <p><span className="font-bold">Sarah</span> created <span className="text-primary font-mono">main.js</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {sidebarTab === 'members' && (
                <div className="space-y-3">
                   {mockEditorUsers.map(user => (
                     <div key={user.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border">
                        <div className="flex items-center gap-3">
                          <div className={`h-8 w-8 rounded-full ${user.color} flex items-center justify-center text-[10px] font-bold text-white`}>
                            {user.name[0]}
                          </div>
                          <div>
                            <p className="text-sm font-bold">{user.name}</p>
                            <p className="text-[10px] text-muted-foreground">{user.active ? 'Editing now' : 'Offline'}</p>
                          </div>
                        </div>
                        {user.active && <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />}
                     </div>
                   ))}
                   <Button variant="outline" className="w-full mt-4 border-dashed border-2">
                     <UserPlus className="h-4 w-4 mr-2" /> Invite More
                   </Button>
                </div>
              )}
            </ScrollArea>
            
            {sidebarTab === 'chat' && (
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  <Input 
                    placeholder="Ask about your code..." 
                    className="rounded-xl h-10"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button size="icon" className="bg-primary shrink-0" onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {!chatOpen && (
          <button 
            onClick={() => { setSidebarTab('chat'); setChatOpen(true); }}
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group"
          >
             <Bot className="h-7 w-7" />
             <span className="absolute right-16 bg-white text-primary font-bold px-3 py-1.5 rounded-lg shadow-lg border border-primary/20 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
               Need help?
             </span>
          </button>
        )}
      </div>
    </div>
  )
}
