"use client"

import { useState, useRef, useEffect } from "react"
import { Send, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Message {
  sender: "user" | "ai"
  text: string
}

const getAIReply = (text: string): string => {
  const t = text.toLowerCase()

  if (t.includes("harga") || t.includes("price") || t.includes("biaya")) {
    return "Untuk informasi harga produk import IMDV Group, silakan klik WhatsApp agar tim kami bisa memberikan katalog & penawaran terbaik."
  }

  if (t.includes("reseller") || t.includes("kerjasama") || t.includes("partner")) {
    return "IMDV membuka peluang reseller & partner bisnis. Kami akan bantu dari awal sampai closing. Klik WhatsApp untuk detail lengkap."
  }

  if (t.includes("produk") || t.includes("barang") || t.includes("katalog")) {
    return "Kami menyediakan berbagai produk fashion import berkualitas tinggi. Anda bisa request katalog melalui WhatsApp."
  }

  if (t.includes("lokasi") || t.includes("alamat") || t.includes("toko")) {
    return "IMDV Group berbasis di Bekasi, Indonesia. Untuk meeting atau kerjasama, silakan hubungi admin kami."
  }

  if (t.includes("pengiriman") || t.includes("ongkir") || t.includes("kirim")) {
    return "Kami melayani pengiriman ke seluruh Indonesia. Untuk estimasi ongkir, silakan hubungi admin via WhatsApp."
  }

  if (t.includes("halo") || t.includes("hi") || t.includes("hello")) {
    return "Halo! Selamat datang di IMDV Group. Ada yang bisa kami bantu hari ini?"
  }

  return "Terima kasih telah menghubungi IMDV Group. Kami siap membantu kebutuhan bisnis import Anda. Silakan tanyakan tentang produk, harga, atau kerjasama reseller."
}

export default function IMDVChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Selamat datang di IMDV Group! 👋 Ada yang bisa kami bantu? Anda bisa bertanya tentang produk, harga, atau peluang reseller.",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = () => {
    if (!input.trim()) return

    const userMsg: Message = { sender: "user", text: input }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const aiReply: Message = {
        sender: "ai",
        text: getAIReply(input),
      }
      setMessages((prev) => [...prev, aiReply])
      setIsTyping(false)
    }, 800)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage()
    }
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-4 md:p-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600')",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative bg-white/95 backdrop-blur-xl shadow-2xl rounded-3xl p-6 md:p-8 w-full max-w-lg border border-white/20">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="mx-auto w-20 h-20 mb-4 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
            <img
              src="/logo.jpg"
              alt="IMDV Group"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none"
                e.currentTarget.parentElement!.innerHTML =
                  '<span class="text-white font-bold text-xl">IMDV</span>'
              }}
            />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            IMDV Group
          </h1>
          <p className="text-slate-600 font-medium">
            Global Fashion Importer
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-green-600 font-medium">Online</span>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-72 overflow-y-auto rounded-2xl p-4 mb-4 bg-slate-50 border border-slate-200">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`mb-3 flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-slate-900 text-white rounded-br-md"
                    : "bg-white text-slate-800 shadow-sm border border-slate-200 rounded-bl-md"
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start mb-3">
              <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-slate-200">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                  <span
                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <span
                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="flex gap-2 mb-4">
          <Input
            className="flex-1 rounded-xl border-slate-200 focus:border-slate-400 focus:ring-slate-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Tulis pertanyaan Anda..."
          />
          <Button
            onClick={sendMessage}
            className="bg-slate-900 hover:bg-slate-800 rounded-xl px-4"
            disabled={!input.trim()}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/6281918599332?text=Halo%20IMDV%20saya%20tertarik"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-green-500/25 hover:shadow-green-500/40"
        >
          <MessageCircle className="w-5 h-5" />
          Chat via WhatsApp
        </a>

        {/* Quick Actions */}
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {["Produk", "Harga", "Reseller", "Lokasi"].map((label) => (
            <button
              key={label}
              onClick={() => {
                setInput(label)
                setTimeout(() => {
                  const userMsg: Message = { sender: "user", text: label }
                  setMessages((prev) => [...prev, userMsg])
                  setIsTyping(true)
                  setTimeout(() => {
                    const aiReply: Message = {
                      sender: "ai",
                      text: getAIReply(label),
                    }
                    setMessages((prev) => [...prev, aiReply])
                    setIsTyping(false)
                    setInput("")
                  }, 800)
                }, 100)
              }}
              className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
