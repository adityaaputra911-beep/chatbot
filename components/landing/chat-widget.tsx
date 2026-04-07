"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Minimize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Message {
  sender: "user" | "ai"
  text: string
}

interface ChatWidgetProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const getAIReply = (text: string): string => {
  const t = text.toLowerCase()

  if (t.includes("harga") || t.includes("price") || t.includes("biaya") || t.includes("paket")) {
    return "Kami punya beberapa paket menarik:\n\n• Paket Fashion: Rp 12jt (25 pcs)\n• Paket Parfum Luxury: Rp 7jt\n• Jastip Jam Mewah: Custom\n\nMau info lengkap? Chat WhatsApp kami untuk katalog dan penawaran spesial!"
  }

  if (t.includes("reseller") || t.includes("kerjasama") || t.includes("partner") || t.includes("join")) {
    return "IMDV membuka peluang reseller & partner bisnis! Keuntungan jadi reseller:\n\n• Margin profit hingga 50%\n• Bimbingan dari nol\n• Support 24/7\n• Grup eksklusif reseller\n\nKlik WhatsApp untuk daftar sekarang!"
  }

  if (t.includes("produk") || t.includes("barang") || t.includes("katalog") || t.includes("fashion")) {
    return "Produk kami meliputi:\n\n• Fashion Import Korea & Jepang\n• Parfum Luxury Original\n• Jam Tangan Mewah (Rolex, Patek Philippe, dll)\n\nSemua produk 100% original dengan garansi kualitas. Mau lihat katalog?"
  }

  if (t.includes("lokasi") || t.includes("alamat") || t.includes("toko") || t.includes("dimana")) {
    return "IMDV Group berbasis di Bekasi, Indonesia. Untuk meeting atau kerjasama bisnis, silakan hubungi admin kami via WhatsApp untuk jadwal."
  }

  if (t.includes("pengiriman") || t.includes("ongkir") || t.includes("kirim")) {
    return "Kami melayani pengiriman ke seluruh Indonesia dengan packaging premium dan asuransi. Estimasi ongkir bisa dicek via WhatsApp dengan alamat lengkap Anda."
  }

  if (t.includes("jam") || t.includes("watch") || t.includes("rolex") || t.includes("patek")) {
    return "Kami menyediakan jasa titip jam tangan mewah:\n\n• Rolex\n• Patek Philippe\n• Audemars Piguet\n• Omega, Cartier, IWC\n\nSemua dari authorized dealer dengan full dokumentasi. Chat WhatsApp untuk konsultasi model dan harga."
  }

  if (t.includes("parfum") || t.includes("perfume")) {
    return "Paket Parfum Luxury kami Rp 7jt termasuk:\n\n• 5 botol parfum original\n• Brand: Chanel, Dior, YSL, dll\n• Sertifikat keaslian\n• Free tester sample\n\n100% authentic guarantee!"
  }

  if (t.includes("halo") || t.includes("hi") || t.includes("hello") || t.includes("hai")) {
    return "Halo! Selamat datang di IMDV Group. Saya siap membantu Anda! Ada yang bisa ditanyakan tentang produk, harga, atau peluang reseller?"
  }

  return "Terima kasih telah menghubungi IMDV Group! Kami adalah partner bisnis import fashion terpercaya.\n\nAnda bisa tanyakan tentang:\n• Produk & Katalog\n• Paket Harga\n• Peluang Reseller\n• Pengiriman\n\nAtau langsung chat WhatsApp untuk respons lebih cepat!"
}

export function ChatWidget({ isOpen, setIsOpen }: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Halo! Selamat datang di IMDV Group. Ada yang bisa kami bantu hari ini?",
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
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 transition-transform ${
          isOpen ? "hidden" : "flex"
        }`}
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">IMDV Support</p>
                <p className="text-xs opacity-80 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full" />
                  Online 24/7
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 bg-background">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`mb-3 flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-secondary text-secondary-foreground rounded-bl-md"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start mb-3">
                <div className="bg-secondary px-4 py-3 rounded-2xl rounded-bl-md">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <span
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <span
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-2 bg-background border-t border-border flex gap-2 overflow-x-auto">
            {["Paket Harga", "Produk", "Reseller", "Jam Mewah"].map((label) => (
              <button
                key={label}
                onClick={() => {
                  setInput(label)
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
                }}
                className="px-3 py-1.5 text-xs font-medium bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-full transition-colors whitespace-nowrap"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-card border-t border-border">
            <div className="flex gap-2">
              <Input
                className="flex-1 bg-background border-border"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Tulis pesan..."
              />
              <Button
                onClick={sendMessage}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!input.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <a
              href="https://wa.me/6281918599332?text=Halo%20IMDV%20saya%20dari%20website"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-3 text-center text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Atau langsung chat via WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  )
}
