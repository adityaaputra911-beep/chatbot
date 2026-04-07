import { Check, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const packages = [
  {
    name: "Paket Fashion",
    originalPrice: "Rp 14.000.000",
    price: "Rp 12.000.000",
    description: "25 pcs fashion import premium pilihan",
    features: [
      "25 pcs produk fashion premium",
      "Mix item (atasan, bawahan, dress)",
      "Branded Korea & Jepang",
      "Free konsultasi bisnis",
      "Panduan jualan online",
      "Support grup reseller",
    ],
    popular: true,
    discount: "HEMAT 2JT",
  },
  {
    name: "Paket Parfum Luxury",
    originalPrice: null,
    price: "Rp 7.000.000",
    description: "Koleksi parfum original brand ternama",
    features: [
      "5 botol parfum original",
      "Brand: Chanel, Dior, YSL, dll",
      "100% Authentic guarantee",
      "Sertifikat keaslian",
      "Free tester sample",
      "Margin profit tinggi",
    ],
    popular: false,
    discount: null,
  },
  {
    name: "Jastip Jam Mewah",
    originalPrice: null,
    price: "Custom",
    description: "Jasa titip jam tangan luxury brand",
    features: [
      "Rolex, Patek Philippe, AP",
      "Omega, Cartier, IWC",
      "Source dari authorized dealer",
      "Full dokumentasi pembelian",
      "Asuransi pengiriman",
      "Konsultasi pilihan model",
    ],
    popular: false,
    discount: null,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-widest">Paket Harga</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Pilih Paket Sesuai Kebutuhan Anda
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Harga transparan tanpa biaya tersembunyi. Semua paket termasuk bimbingan dan support penuh.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-card border rounded-2xl p-6 md:p-8 ${
                pkg.popular
                  ? "border-primary shadow-lg shadow-primary/10"
                  : "border-border"
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 bg-primary text-primary-foreground rounded-full text-sm font-medium">
                    <Star className="w-4 h-4 fill-current" />
                    Terlaris
                  </div>
                </div>
              )}

              {/* Discount Badge */}
              {pkg.discount && (
                <div className="absolute -top-3 -right-3">
                  <div className="px-3 py-1 bg-red-500 text-white rounded-full text-xs font-bold">
                    {pkg.discount}
                  </div>
                </div>
              )}

              <div className="text-center mb-6 pt-2">
                <h3 className="font-serif text-2xl font-bold mb-2 text-foreground">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>

                {/* Price */}
                <div className="mb-2">
                  {pkg.originalPrice && (
                    <p className="text-muted-foreground line-through text-lg">{pkg.originalPrice}</p>
                  )}
                  <p className={`font-bold ${pkg.price === "Custom" ? "text-3xl text-primary" : "text-4xl text-foreground"}`}>
                    {pkg.price}
                  </p>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </span>
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={`https://wa.me/6281918599332?text=Halo%20IMDV%20saya%20tertarik%20dengan%20${encodeURIComponent(pkg.name)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  className={`w-full ${
                    pkg.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {pkg.price === "Custom" ? "Konsultasi Gratis" : "Pesan Sekarang"}
                </Button>
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-muted-foreground text-sm mt-8">
          * Harga belum termasuk ongkos kirim. Pengiriman ke seluruh Indonesia.
        </p>
      </div>
    </section>
  )
}
