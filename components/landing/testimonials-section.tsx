import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sinta Dewi",
    location: "Jakarta",
    role: "Reseller Fashion",
    content: "Sudah 2 tahun jadi reseller IMDV. Produknya selalu berkualitas dan tim supportnya sangat responsif. Omzet saya naik 3x lipat!",
    rating: 5,
  },
  {
    name: "Ahmad Rizki",
    location: "Surabaya",
    role: "Owner Boutique",
    content: "Awalnya ragu, tapi setelah coba paket pertama langsung yakin. Barangnya original semua dan harga memang lebih murah dari kompetitor.",
    rating: 5,
  },
  {
    name: "Maya Putri",
    location: "Bandung",
    role: "Online Seller",
    content: "Yang bikin beda IMDV itu supportnya 24 jam beneran. Pernah ada kendala pengiriman jam 11 malam, langsung ditangani.",
    rating: 5,
  },
  {
    name: "Budi Santoso",
    location: "Medan",
    role: "Dropshipper",
    content: "Paket fashion 12 juta worth it banget! 25 pcs semua laku dalam 2 minggu. Sekarang sudah repeat order 5x.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-widest">Testimoni</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Apa Kata Reseller Kami?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Bergabunglah dengan ratusan reseller sukses yang telah mempercayakan bisnis importnya kepada IMDV Group.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-colors"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-6 text-lg">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} - {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: "500+", label: "Reseller Aktif" },
            { value: "98%", label: "Tingkat Kepuasan" },
            { value: "10K+", label: "Produk Terjual" },
            { value: "5+", label: "Tahun Pengalaman" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
