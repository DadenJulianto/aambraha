'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

const WHATSAPP_NUMBER = '628XXXXXXXXXX'
const WHATSAPP_URL = (template: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20saya%20ingin%20pesan%20template%20${encodeURIComponent(template)}`

const templates = [
  { id: 1, name: 'Elegant Monogram', image: '/template-1.jpg' },
  { id: 2, name: 'Modern Geometric', image: '/template-2.jpg' },
  { id: 3, name: 'Romantic Florals', image: '/template-3.jpg' },
  { id: 4, name: 'Minimalist Line', image: '/template-4.jpg' },
  { id: 5, name: 'Luxury Foil', image: '/template-5.jpg' },
  { id: 6, name: 'Bohemian Garden', image: '/template-6.jpg' },
]

const features = [
  {
    icon: '✨',
    title: 'Praktis & Mudah',
    description: 'Pilih template, atur detail, dan kirim dalam hitungan menit tanpa ribet',
  },
  {
    icon: '💚',
    title: 'Hemat Biaya',
    description: 'Harga terjangkau dengan kualitas premium, tanpa biaya cetak dan pengiriman',
  },
  {
    icon: '📱',
    title: 'Mudah Diakses',
    description: 'Tamu dapat membuka undangan dari smartphone kapan saja, dimana saja',
  },
  {
    icon: '🎨',
    title: 'Desain Modern',
    description: 'Pilih dari berbagai template elegan yang dapat disesuaikan dengan tema Anda',
  },
]

const testimonials = [
  {
    name: 'Sinta & Budi',
    text: 'Undangan digital kami sangat indah dan tamu sangat terkesan. Proses order sangat mudah!',
    role: 'Pengantin 2024',
  },
  {
    name: 'Lina & Rudi',
    text: 'Pelayanan cepat, desain premium, harga terjangkau. Rekomendasi banget untuk calon pengantin!',
    role: 'Pengantin 2024',
  },
  {
    name: 'Dina & Arif',
    text: 'Tamu kami sangat senang menerima undangan digital yang elegan dan praktis.',
    role: 'Pengantin 2024',
  },
]

const steps = [
  {
    number: 1,
    title: 'Pilih Template',
    description: 'Lihat katalog kami dan pilih design yang sesuai dengan tema pernikahan Anda',
  },
  {
    number: 2,
    title: 'Hubungi via WhatsApp',
    description: 'Hubungi kami melalui WhatsApp untuk konsultasi dan penyesuaian design',
  },
  {
    number: 3,
    title: 'Undangan Siap Pakai',
    description: 'Dapatkan undangan digital yang siap dibagikan ke semua tamu Anda',
  },
]

export default function Page() {
  const [isLoading, setIsLoading] = useState(true)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL('Katalog')}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110"
        title="Chat via WhatsApp"
      >
        💬
      </a>

      {/* Header/Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-serif font-bold text-primary">Aambraha</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#katalog" className="text-foreground/70 hover:text-foreground transition-colors">
              Katalog
            </a>
            <a href="#keunggulan" className="text-foreground/70 hover:text-foreground transition-colors">
              Keunggulan
            </a>
            <a href="#cara-pesan" className="text-foreground/70 hover:text-foreground transition-colors">
              Cara Pesan
            </a>
          </nav>
          <Link href={WHATSAPP_URL('Katalog')} target="_blank">
            <Button className="bg-primary hover:bg-primary/90 text-white">Pesan Sekarang</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-40">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-foreground text-balance leading-tight">
              Sebar Undangan Digital Lebih Mudah & Elegan
            </h1>
            <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto text-balance">
              Undangan digital berkualitas premium dengan desain elegan untuk hari istimewa Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <a href="#katalog">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-base px-8">
                  Lihat Katalog
                </Button>
              </a>
              <Link href={WHATSAPP_URL('Katalog')} target="_blank">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 text-base px-8">
                  Pesan via WhatsApp
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan Section */}
      <section id="keunggulan" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Kenapa Pilih Kami?</h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              Kami menyediakan solusi undangan digital berkualitas tinggi dengan layanan terbaik
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-secondary/50 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:bg-secondary/80"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Katalog Section */}
      <section id="katalog" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Katalog Template</h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              Pilih dari berbagai desain elegan yang kami sediakan
            </p>
          </div>

          {/* Grid Katalog */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {templates.map((template) => (
              <div
                key={template.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onMouseEnter={() => setHoveredCard(template.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Image Container dengan Zoom Effect */}
                <div className="relative h-80 overflow-hidden bg-muted">
                  <Image
                    src={template.image}
                    alt={template.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={template.id <= 3}
                  />

                  {/* Overlay dengan Tombol */}
                  <div
                    className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4 transition-all duration-300 ${
                      hoveredCard === template.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Button
                      asChild
                      className="bg-primary hover:bg-primary/90 text-white px-8 py-2 text-base"
                    >
                      <a href={WHATSAPP_URL(template.name)} target="_blank" rel="noopener noreferrer">
                        Pesan via WhatsApp
                      </a>
                    </Button>
                    <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-2">
                      Lihat Detail
                    </Button>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground">{template.name}</h3>
                  <p className="text-sm text-foreground/60 mt-2">Template undangan digital premium</p>
                </div>
              </div>
            ))}
          </div>

          {/* Phone Preview Section */}
          <div className="mt-32 bg-gradient-to-b from-secondary/50 to-secondary/30 rounded-3xl p-12 md:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Preview Undangan di HP
                </h2>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  Tamu Anda dapat membuka undangan dengan mudah di smartphone mereka. Desain responsif kami
                  memastikan tampilan sempurna di semua ukuran layar.
                </p>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex items-start gap-3">
                    <span className="text-primary text-xl mt-0.5">✓</span>
                    <span>Tampilan sempurna di semua perangkat</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary text-xl mt-0.5">✓</span>
                    <span>Animasi elegan yang mempercantik</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary text-xl mt-0.5">✓</span>
                    <span>Fitur RSVP langsung dari undangan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary text-xl mt-0.5">✓</span>
                    <span>Statistik tamu yang RSVP</span>
                  </li>
                </ul>
              </div>

              {/* Phone Mockup */}
              <div className="relative h-full flex items-center justify-center">
                <div className="relative w-full max-w-sm">
                  {/* Phone Frame */}
                  <div className="relative mx-auto bg-black rounded-4xl p-3 shadow-2xl" style={{ aspectRatio: '9/16' }}>
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-2xl z-10" />

                    {/* Screen Content */}
                    <div
                      className="w-full h-full rounded-3xl bg-white overflow-hidden flex flex-col items-center justify-center relative"
                      style={{ backgroundImage: 'url(/template-1.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <div className="relative z-10 text-center px-4 space-y-4">
                        <div className="text-white text-2xl font-serif font-bold drop-shadow-lg">Undangan Digital</div>
                        <div className="text-white/90 text-sm drop-shadow-lg">Swipe untuk melihat detail</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cara Pesan Section */}
      <section id="cara-pesan" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Cara Pemesanan</h2>
            <p className="text-foreground/70 text-lg">Proses mudah dalam 3 langkah sederhana</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                {/* Nomor Step */}
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white font-serif font-bold text-2xl shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Connector Line */}
                {step.number < 3 && (
                  <div className="hidden md:block absolute top-8 left-24 w-full border-t-2 border-dashed border-primary/30 transform translate-y-0" />
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="mt-16 text-center">
            <Link href={WHATSAPP_URL('Katalog')} target="_blank">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-base px-10">
                Mulai Pesan Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Testimoni Klien</h2>
            <p className="text-foreground/70 text-lg">Kepuasan klien adalah prioritas kami</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-primary text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-foreground/80 text-base mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto text-center text-white space-y-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-balance">
            Jangan Tunda Lagi, Pesan Sekarang!
          </h2>
          <p className="text-lg text-white/90 text-balance max-w-2xl mx-auto">
            Hubungi kami sekarang melalui WhatsApp dan dapatkan konsultasi gratis untuk desain undangan impian Anda
          </p>
          <Link href={WHATSAPP_URL('Katalog')} target="_blank">
            <Button size="lg" className="bg-white hover:bg-white/90 text-primary font-semibold text-base px-12">
              Chat WhatsApp Sekarang
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">Memonika</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Solusi undangan digital berkualitas premium untuk hari istimewa Anda
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Menu</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a href="#katalog" className="hover:text-white transition-colors">
                    Katalog
                  </a>
                </li>
                <li>
                  <a href="#keunggulan" className="hover:text-white transition-colors">
                    Keunggulan
                  </a>
                </li>
                <li>
                  <a href="#cara-pesan" className="hover:text-white transition-colors">
                    Cara Pesan
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Hubungi Kami</h4>
              <a href={WHATSAPP_URL('Katalog')} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
                WhatsApp: {WHATSAPP_NUMBER}
              </a>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>&copy; 2026 Deden Julianto. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
