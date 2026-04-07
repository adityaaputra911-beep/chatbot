import { Clock, Globe, Shield, HeadphonesIcon, Truck, Award } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Tim customer service kami siap membantu Anda kapan saja, termasuk di hari libur.",
  },
  {
    icon: Globe,
    title: "Global Supplier Network",
    description: "Akses ke supplier terpercaya dari 15+ negara termasuk Korea, Jepang, China, dan Eropa.",
  },
  {
    icon: Shield,
    title: "Produk Berkualitas",
    description: "Setiap produk melalui quality control ketat untuk memastikan kualitas premium.",
  },
  {
    icon: HeadphonesIcon,
    title: "Bimbingan Bisnis",
    description: "Pendampingan dari awal hingga closing untuk memaksimalkan profit Anda.",
  },
  {
    icon: Truck,
    title: "Pengiriman Aman",
    description: "Packaging premium dan asuransi pengiriman untuk keamanan produk Anda.",
  },
  {
    icon: Award,
    title: "Garansi Kualitas",
    description: "Jaminan pengembalian jika produk tidak sesuai dengan deskripsi.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-widest">Keunggulan Kami</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Mengapa Reseller Memilih IMDV Group?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Kami berkomitmen memberikan layanan terbaik untuk mendukung kesuksesan bisnis reseller di seluruh Indonesia.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
