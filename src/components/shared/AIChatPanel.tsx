import { useState, useRef, useEffect } from 'react'
import { X, Send, Sparkles, FileText, Mail, BarChart2, Loader } from 'lucide-react'
import { aiService, type ChatMessage } from '@/services/aiService'
import { useUiStore } from '@/store/uiStore'

const QUICK_ACTIONS = [
  { label: 'Draft follow-up email', icon: <Mail size={13} />, prompt: 'Draft a follow-up email for a client whose policy is due for renewal in 30 days.' },
  { label: 'Summarize client', icon: <FileText size={13} />, prompt: 'Summarize this client\'s policy history, communications, and risk profile.' },
  { label: 'Explain lead score', icon: <BarChart2 size={13} />, prompt: 'Why was this lead scored the way it was? What factors contributed most?' },
]

interface MessageBubble extends ChatMessage {
  id: string
  streaming?: boolean
}

export function AIChatPanel() {
  const aiPanelOpen = useUiStore((s) => s.aiPanelOpen)
  const setAiPanelOpen = useUiStore((s) => s.setAiPanelOpen)
  const [messages, setMessages] = useState<MessageBubble[]>([
    { id: 'welcome', role: 'assistant', content: 'Hello. I\'m your CRM AI assistant. I can help you draft emails, explain lead scores, summarise clients, or answer questions about your policies and pipeline.\n\nWhat would you like to do?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (aiPanelOpen) setTimeout(() => inputRef.current?.focus(), 100)
  }, [aiPanelOpen])

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return
    const userMsg: MessageBubble = { id: `u${Date.now()}`, role: 'user', content: text }
    const assistantId = `a${Date.now()}`
    const assistantMsg: MessageBubble = { id: assistantId, role: 'assistant', content: '', streaming: true }

    setMessages((prev) => [...prev, userMsg, assistantMsg])
    setInput('')
    setLoading(true)

    const history: ChatMessage[] = [...messages.map(m => ({ role: m.role, content: m.content })), { role: 'user', content: text }]

    try {
      await aiService.chat(history, (token) => {
        setMessages((prev) => prev.map((m) =>
          m.id === assistantId ? { ...m, content: m.content + token } : m
        ))
      })
    } finally {
      setMessages((prev) => prev.map((m) =>
        m.id === assistantId ? { ...m, streaming: false } : m
      ))
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input) }
  }

  if (!aiPanelOpen) return null

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex flex-col w-full max-w-[400px] bg-white shadow-[−4px_0_32px_rgba(11,31,58,0.16)] border-l border-[#DDE1E7]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#DDE1E7] bg-[#0B1F3A]">
        <div className="flex items-center gap-2">
          <Sparkles size={15} className="text-[#C9A227]" />
          <span className="text-[13px] font-semibold text-white">AI Assistant</span>
        </div>
        <button onClick={() => setAiPanelOpen(false)} className="text-white/60 hover:text-white transition-colors">
          <X size={16} />
        </button>
      </div>

      {/* Quick actions */}
      <div className="px-3 py-2 border-b border-[#DDE1E7] bg-[#F8FAFC] flex gap-1.5 flex-wrap">
        {QUICK_ACTIONS.map((a) => (
          <button
            key={a.label}
            onClick={() => sendMessage(a.prompt)}
            disabled={loading}
            className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#1F3A5F] bg-white border border-[#DDE1E7] rounded-[4px] hover:border-[#C9A227] hover:text-[#C9A227] transition-colors disabled:opacity-40"
          >
            {a.icon} {a.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="w-6 h-6 rounded bg-[#0B1F3A] flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                <Sparkles size={10} className="text-[#C9A227]" />
              </div>
            )}
            <div className={`max-w-[85%] px-3 py-2 rounded-[6px] text-[13px] leading-relaxed whitespace-pre-wrap ${
              msg.role === 'user'
                ? 'bg-[#0B1F3A] text-white'
                : 'bg-[#F3F5F7] text-[#11202E]'
            }`}>
              {msg.content}
              {msg.streaming && <span className="inline-block w-1 h-3.5 bg-[#C9A227] ml-0.5 animate-pulse" />}
            </div>
          </div>
        ))}
        {loading && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#0B1F3A] flex items-center justify-center flex-shrink-0">
              <Loader size={10} className="text-[#C9A227] animate-spin" />
            </div>
            <div className="bg-[#F3F5F7] px-3 py-2 rounded-[6px] text-[13px] text-[#64748B]">Thinking…</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-[#DDE1E7]">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about clients, policies, leads…"
            rows={2}
            className="flex-1 resize-none text-[13px] border border-[#DDE1E7] rounded-[6px] px-3 py-2 text-[#11202E] placeholder-[#CBD2D9] focus:outline-none focus:border-[#C9A227] transition-colors"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="flex-shrink-0 w-8 h-8 bg-[#0B1F3A] hover:bg-[#1F3A5F] disabled:opacity-40 text-white rounded-[6px] flex items-center justify-center transition-colors"
          >
            <Send size={13} />
          </button>
        </div>
        <p className="text-[10px] text-[#CBD2D9] mt-1.5">Press Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  )
}
