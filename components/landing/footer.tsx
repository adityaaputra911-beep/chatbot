import Image from "next/image"
import Link from "next/link"
import { Instagram, Facebook, MessageCircle } from "lucide-react"

const footerLinks = {
  products: [
    { label: "Fashion Import", href: "#products" },
    { label: "Parfum Luxury", href: "#products" },
    { label: "Jam Tangan Mewah", href: "#products" },
    { label: "Aksesoris Premium", href: "#products" },
  ],
  company: [
    { label: "Tentang Kami", href: "#" },
    { label: "Cara Kerja", href: "#" },
    { label: "Testimoni", href: "#testimonials" },
    { label: "FAQ", href: "#" },
  ],
  support: [
    { label: "Hubungi Kami", href: "#contact" },
    { label: "WhatsApp", href: "https://wa.me/6281918599332" },
    { label: "Kebijakan Privasi", href: "#" },
    { label: "Syarat & Ketentuan", href: "#" },
  ],
}

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: MessageCircle, href: "https://wa.me/6281918599332", label: "WhatsApp" },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        {/* Main Footer */}
        <div className="py-12 md:py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-primary/10">
                <Image
                  src="/logo.jpg"
                  alt="IMDV Group"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-foreground">IMDV</span>
                <span className="text-primary font-serif text-2xl font-bold">.</span>
              </div>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-sm">
              Partner bisnis import fashion terpercaya untuk reseller Indonesia. 
              Akses langsung ke supplier global dengan harga kompetitif.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Produk</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Perusahaan</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Bantuan</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} IMDV Group. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Bekasi, Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}
