"use client"

import { useState, useRef, useEffect } from "react"
import { Send, User, Bot, Wallet, FileText, ShieldAlert, Search, PieChart, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm Ducklene, your AI Web3 assistant. How can I help you explore the blockchain today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]')
    if (scrollContainer) {
      scrollContainer.scrollTop = scrollContainer.scrollHeight
    }
  }, [messages])

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsLoading(true)

    try {
      // Logic for different command detection could go here (e.g. if text starts with 0x)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      })

      const data = await response.json()
      
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response || "I'm sorry, I encountered an error processing that request.",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMsg])
    } catch (error) {
      console.error(error)
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Network error. Please make sure the backend is running.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMsg])
    } finally {
      setIsLoading(false)
    }
  }

  const quickActions = [
    { icon: <Wallet className="w-4 h-4" />, label: "Analyze Wallet", prompt: "Analyze this wallet: " },
    { icon: <FileText className="w-4 h-4" />, label: "Explain Contract", prompt: "Explain this contract: " },
    { icon: <ShieldAlert className="w-4 h-4" />, label: "Detect Scam", prompt: "Detect potential scams for: " },
    { icon: <Search className="w-4 h-4" />, label: "Research Project", prompt: "Research this project: " },
    { icon: <PieChart className="w-4 h-4" />, label: "Portfolio Insights", prompt: "Give me portfolio insights for: " },
  ]

  const suggestedQuestions = [
    "What is the current gas price on Ethereum?",
    "Analyze wallet 0xde0b295669a9fd93d5f28d9ec85e40f4cb697bae",
    "Explain the Uniswap V3 Factory contract",
    "Is 'PepeSafe' token a rugpull risk?",
  ]

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card p-4 flex flex-col gap-4 hidden md:flex">
        <div className="flex items-center gap-2 px-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center font-bold text-white">D</div>
          <span className="text-xl font-bold tracking-tight text-white">Ducklene</span>
        </div>
        
        <div className="space-y-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase px-2 mb-2">Quick Actions</p>
          {quickActions.map((action) => (
            <Button
              key={action.label}
              variant="ghost"
              className="w-full justify-start gap-3 hover:bg-brand/10 hover:text-brand"
              onClick={() => setInput(action.prompt)}
            >
              {action.icon}
              {action.label}
            </Button>
          ))}
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative min-w-0">
        <header className="h-16 border-b border-border flex items-center px-6 justify-between bg-card/50 backdrop-blur-sm">
          <h2 className="font-semibold text-lg text-white">Web3 Intelligence Chat</h2>
          <div className="flex items-center gap-4">
             <div className="text-xs text-muted-foreground flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                Mainnet Live
             </div>
          </div>
        </header>

        <ScrollArea ref={scrollAreaRef} className="flex-1 p-6">
          <div className="max-w-3xl mx-auto space-y-6 pb-20">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex gap-4",
                    m.role === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <Avatar className={cn(
                    "w-8 h-8",
                    m.role === "assistant" ? "bg-brand/20 border border-brand/50" : "bg-muted"
                  )}>
                    {m.role === "assistant" ? <Bot className="p-1.5 text-brand" /> : <User className="p-1.5" />}
                  </Avatar>
                  
                  <div className={cn(
                    "flex flex-col gap-1 max-w-[80%]",
                    m.role === "user" ? "items-end" : "items-start"
                  )}>
                    <Card className={cn(
                      "rounded-2xl border-none",
                      m.role === "user" ? "bg-brand text-white" : "bg-secondary text-foreground"
                    )}>
                      <CardContent className="p-3 text-sm leading-relaxed whitespace-pre-wrap">
                        {m.content}
                      </CardContent>
                    </Card>
                    <div className="flex items-center gap-2 px-1">
                        <span className="text-[10px] text-muted-foreground">
                            {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {m.role === "assistant" && (
                            <button onClick={() => navigator.clipboard.writeText(m.content)} className="text-muted-foreground hover:text-brand transition-colors">
                                <Copy className="w-3 h-3" />
                            </button>
                        )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
                <Avatar className="w-8 h-8 bg-brand/20 border border-brand/50">
                  <Bot className="p-1.5 text-brand" />
                </Avatar>
                <div className="bg-secondary rounded-2xl p-4 flex gap-1 items-center">
                    <div className="w-1.5 h-1.5 bg-brand rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-brand rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-brand rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>

        {/* Input area */}
        <div className="p-4 border-t border-border bg-background/80 backdrop-blur-md absolute bottom-0 left-0 right-0">
          <div className="max-w-3xl mx-auto flex gap-2">
            <Input 
              placeholder="Ask anything about Web3..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="bg-secondary/50 border-white/5 focus-visible:ring-brand h-12"
            />
            <Button size="icon" onClick={() => handleSend()} disabled={isLoading} className="h-12 w-12 rounded-xl bg-brand hover:bg-brand/90 glow-orange">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </main>

      {/* Right Sidebar - Suggestions */}
      <aside className="w-72 border-l border-border bg-card/30 p-6 hidden lg:flex flex-col gap-6">
        <div>
           <h3 className="text-sm font-semibold text-white mb-4">Suggested Questions</h3>
           <div className="space-y-3">
             {suggestedQuestions.map((q) => (
                <button 
                  key={q}
                  onClick={() => handleSend(q)}
                  className="text-xs text-left w-full p-3 rounded-xl bg-secondary/30 border border-white/5 hover:border-brand/30 hover:bg-brand/5 transition-all text-muted-foreground hover:text-foreground"
                >
                  {q}
                </button>
             ))}
           </div>
        </div>
        
        <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-brand/20 to-transparent border border-brand/20">
            <p className="text-xs font-semibold text-brand mb-1">PRO TIP</p>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
                Paste any Ethereum address to automatically trigger a deep analysis of holdings and activity.
            </p>
        </div>
      </aside>
    </div>
  )
}
