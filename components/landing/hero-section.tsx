"use client"

import Image from "next/image"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Luxury Fashion Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary">Trusted Import Partner</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 text-balance">
              Partner Import
              <span className="text-primary"> Fashion </span>
              Terpercaya untuk Reseller
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Mulai bisnis fashion import Anda bersama IMDV Group. Akses langsung ke supplier global, 
              produk berkualitas premium, dan dukungan 24 jam untuk kesuksesan bisnis Anda.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-10">
              <div>
                <p className="text-3xl md:text-4xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Reseller Aktif</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Negara Supplier</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground">Support</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/6281918599332?text=Halo%20IMDV%20saya%20tertarik%20menjadi%20reseller"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  Mulai Sekarang
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <a href="#products">
                <Button size="lg" variant="outline" className="gap-2 border-border hover:bg-secondary">
                  <Play className="w-4 h-4" />
                  Lihat Produk
                </Button>
              </a>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              
              <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8">
                <h3 className="font-serif text-2xl font-bold mb-6">Mengapa IMDV?</h3>
                <ul className="space-y-4">
                  {[
                    "Produk Original & Berkualitas",
                    "Harga Kompetitif dari Supplier Langsung",
                    "Bimbingan Bisnis dari Nol",
                    "Jaringan Supplier 15+ Negara",
                    "Garansi Kualitas 100%",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="w-2 h-2 bg-primary rounded-full" />
                      </span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
