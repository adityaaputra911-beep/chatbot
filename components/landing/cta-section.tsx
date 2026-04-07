import { ArrowRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative max-w-4xl mx-auto">
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />

          <div className="relative bg-card border border-border rounded-3xl p-8 md:p-12 lg:p-16 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary">Konsultasi Gratis</span>
            </span>

            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              Siap Memulai Bisnis Import Anda?
            </h2>

            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
              Konsultasikan kebutuhan bisnis Anda dengan tim ahli kami. 
              Kami siap membantu Anda dari nol hingga sukses menjadi reseller fashion import.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/6281918599332?text=Halo%20IMDV%20saya%20ingin%20konsultasi%20bisnis%20import"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white gap-2 w-full sm:w-auto">
                  <MessageCircle className="w-5 h-5" />
                  Chat WhatsApp Sekarang
                </Button>
              </a>
              <a href="#pricing">
                <Button size="lg" variant="outline" className="gap-2 border-border hover:bg-secondary w-full sm:w-auto">
                  Lihat Paket Harga
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>

            {/* Contact Info */}
            <div className="mt-10 pt-8 border-t border-border">
              <p className="text-muted-foreground mb-4">Atau hubungi kami langsung:</p>
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <a href="tel:+6281918599332" className="text-foreground hover:text-primary transition-colors">
                  +62 819-1859-9332
                </a>
                <span className="text-border hidden sm:inline">|</span>
                <a href="mailto:info@imdvgroup.com" className="text-foreground hover:text-primary transition-colors">
                  info@imdvgroup.com
                </a>
                <span className="text-border hidden sm:inline">|</span>
                <span className="text-muted-foreground">Bekasi, Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
