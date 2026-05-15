import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import SparkyIllustration from '../components/SparkyIllustration'
import BottomNav from '../components/BottomNav'
import { useApp } from '../context/AppContext'

const SYSTEM_PROMPT = `You are Sparky, the friendly AI assistant for SPark — a smart parking app. 
You help users find parking spots, understand their parking session, 
answer questions about the app, and give directions. 
Keep responses short, friendly, and helpful. Use simple language. 
You can access the user's current parking session data when provided.`

export default function Sparky() {
  const { hasActiveSession, currentSession } = useApp()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi there! Sparky here! How can I assist you today?" }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  if (!hasActiveSession && !currentSession) {
    return (
      <div className="flex flex-col h-screen w-full bg-white relative">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => navigate(-1)} className="p-2">
            <ArrowLeft className="w-5 h-5 text-spark-dark" />
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <SparkyIllustration size={140} mood="sad" />
          <p className="text-spark-dark text-center text-base mt-6 font-poppins font-semibold">
            Kroo-kroo....
          </p>
          <p className="text-spark-gray text-center text-sm mt-2 font-poppins">
            You haven't listed a parking spot or a location yet.
          </p>
        </div>
        <div className="px-4 pb-20">
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-3">
            <input
              disabled
              placeholder="Start a parking session first..."
              className="flex-1 bg-transparent text-gray-400 text-sm outline-none"
            />
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
              <Send className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
        <BottomNav />
      </div>
    )
  }

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input.trim() }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')
    setIsTyping(true)

    try {
      const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

      if (!apiKey || apiKey === 'your_api_key_here') {
        setTimeout(() => {
          const fallbackResponses = [
            "Woof! Your parking spot is at 1st Floor, Zone 1, Spot A3. Need directions?",
            "Your current session at Ezem Malls started at 9:00 AM. The rate is ₱50/hour!",
            "Need to find your car? Head to 1st Floor, Zone 1, look for spot A3!",
            "The exit is straight ahead from your spot. Don't forget to scan your QR at the gate!",
            "Woof woof! I'm Sparky, your parking buddy! Ask me anything about your session.",
          ]
          const response = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
          setMessages(prev => [...prev, { role: 'assistant', content: response }])
          setIsTyping(false)
        }, 1000)
        return
      }

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `${SYSTEM_PROMPT}\n\nCurrent session: ${JSON.stringify(currentSession)}`,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        })
      })

      const data = await response.json()
      const assistantMessage = data.content?.[0]?.text || "Woof! Sorry, I got confused. Can you ask again?"
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Kroo-kroo... I'm having trouble connecting. Please try again!" }])
    } finally {
      setIsTyping(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex flex-col h-screen w-full bg-spark-blue relative">
      {/* Header */}
      <div className="flex items-center px-4 py-3">
        <button onClick={() => navigate(-1)} className="p-2">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h2 className="flex-1 font-poppins font-semibold text-sm text-white text-center pr-8">
          Sparky here! Need help?
        </h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                  <span className="text-[10px]">🐕</span>
                </div>
              )}
              <div
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                  msg.role === 'user'
                    ? 'bg-blue-800 text-white rounded-br-sm'
                    : 'bg-white text-spark-dark rounded-bl-sm'
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center mr-2">
              <span className="text-[10px]">🐕</span>
            </div>
            <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-spark-gray rounded-full" />
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-spark-gray rounded-full" />
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-spark-gray rounded-full" />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 bg-spark-blue">
        <div className="flex items-center gap-2 bg-white/15 rounded-full px-4 py-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder-white/50"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="btn-press w-8 h-8 rounded-full bg-white flex items-center justify-center disabled:opacity-40"
          >
            <Send className="w-4 h-4 text-spark-blue" />
          </button>
        </div>
      </div>
    </div>
  )
}
