import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    title: "Fashion Import Premium",
    description: "Koleksi fashion branded dari Korea, Jepang, dan Eropa. Tersedia paket bundle untuk reseller dengan harga kompetitif.",
    image: "/images/fashion-package.jpg",
    features: ["Branded Fashion", "Quality Control", "Bundle Reseller"],
  },
  {
    title: "Parfum Luxury Original",
    description: "Parfum original dari brand ternama dunia. Garansi 100% authentic dengan harga supplier langsung.",
    image: "/images/perfume-luxury.jpg",
    features: ["100% Original", "Direct Supplier", "Best Price"],
  },
  {
    title: "Jam Tangan Mewah",
    description: "Jasa titip jam tangan luxury seperti Rolex, Patek Philippe, Audemars Piguet, dan brand premium lainnya.",
    image: "/images/luxury-watch.jpg",
    features: ["Rolex", "Patek Philippe", "Audemars Piguet"],
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-widest">Produk Kami</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Kategori Produk Import Premium
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Beragam pilihan produk import berkualitas tinggi untuk memenuhi kebutuhan bisnis reseller Anda.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="font-serif text-2xl font-bold mb-3 text-foreground">{product.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.features.map((feature, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <a
                  href="https://wa.me/6281918599332?text=Halo%20IMDV%20saya%20tertarik%20dengan%20produk%20${encodeURIComponent(product.title)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="w-full gap-2 border-border hover:bg-primary hover:text-primary-foreground hover:border-primary">
                    Lihat Detail
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
