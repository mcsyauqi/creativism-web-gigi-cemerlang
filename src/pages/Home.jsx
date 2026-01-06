import { Link } from 'react-router-dom'
import {
  Sparkles,
  Stethoscope,
  ShieldCheck,
  Heart,
  ChevronRight,
  Star,
  Users,
  Award,
  Zap,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

// Services data
const services = [
  {
    icon: Sparkles,
    name: 'Pembersihan & Scaling',
    price: 'Rp 250.000',
    desc: 'Membersihkan plak dan karang gigi',
  },
  {
    icon: Stethoscope,
    name: 'Tambal Gigi',
    price: 'Mulai Rp 150.000',
    desc: 'Composite filling, warna natural',
  },
  {
    icon: Zap,
    name: 'Cabut Gigi',
    price: 'Mulai Rp 200.000',
    desc: 'Anastesi modern, minimal pain',
  },
  {
    icon: Star,
    name: 'Veneer Gigi',
    price: 'Mulai Rp 3.000.000',
    desc: 'Gigi tampak sempurna dan natural',
  },
  {
    icon: Award,
    name: 'Kawat Gigi/Behel',
    price: 'Mulai Rp 8.000.000',
    desc: 'Metal, ceramic, atau clear aligner',
  },
  {
    icon: ShieldCheck,
    name: 'Implant Gigi',
    price: 'Mulai Rp 15.000.000',
    desc: 'Solusi permanen untuk gigi hilang',
  },
]

// Why choose us data
const features = [
  {
    icon: Users,
    title: 'Dokter Gigi Spesialis',
    desc: 'Tim dokter dengan berbagai spesialisasi dan pengalaman lebih dari 10 tahun',
  },
  {
    icon: Zap,
    title: 'Teknologi Modern',
    desc: 'Digital X-Ray, Laser Treatment, dan CAD/CAM untuk hasil presisi',
  },
  {
    icon: ShieldCheck,
    title: 'Sterilisasi Ketat',
    desc: 'Protokol sterilisasi standar internasional untuk keamanan Anda',
  },
  {
    icon: Heart,
    title: 'Nyaman & Tidak Sakit',
    desc: 'Anastesi modern dan teknik gentle untuk pengalaman tanpa rasa takut',
  },
]

// Doctors preview
const doctors = [
  {
    name: 'drg. Andika Wijaya, Sp.KG',
    specialty: 'Konservasi Gigi',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
  },
  {
    name: 'drg. Sarah Putri, Sp.Ort',
    specialty: 'Ortodonti',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
  },
  {
    name: 'drg. Maya Indah, Sp.KGA',
    specialty: 'Kedokteran Gigi Anak',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
  },
]

// Testimonials
const testimonials = [
  {
    name: 'Ibu Rina Susanti',
    service: 'Pasien Scaling',
    rating: 5,
    text: 'Saya takut ke dokter gigi sejak kecil. Tapi di Gigi Cemerlang, drg. Maya sangat sabar dan gentle. Sekarang rutin scaling setiap 6 bulan!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Sinta Maharani',
    service: 'Pasien Veneer',
    rating: 5,
    text: 'Veneer gigi di sini hasilnya natural banget. Tidak kelihatan palsu sama sekali. Worth the investment! Sangat recommend.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Bapak Hendra',
    service: 'Pasien Implant',
    rating: 5,
    text: 'Proses implant gigi berjalan lancar. drg. Budi menjelaskan setiap langkah dengan detail. Hasilnya sempurna seperti gigi asli!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
]

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-mint via-primary-50 to-accent-50"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-100/50 to-transparent"></div>

        {/* Decorative Elements */}
        <div className="absolute top-40 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-200/30 rounded-full blur-3xl"></div>

        <div className="container-custom mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-lg shadow-primary-500/10">
                <Award className="w-4 h-4 text-primary-500" />
                <span className="text-sm font-medium text-secondary-700">Klinik Gigi Terpercaya Sejak 2015</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-800 mb-6 leading-tight">
                Perawatan Gigi Modern untuk{' '}
                <span className="gradient-text">Senyum Sempurna</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-secondary-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Teknologi terkini, dokter berpengalaman, dan ruang perawatan nyaman.
                Karena kesehatan gigi adalah investasi seumur hidup.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <a
                  href="https://wa.me/628123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-lg px-8 py-4"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Booking Appointment
                </a>
                <Link to="/services" className="btn-secondary text-lg px-8 py-4">
                  Lihat Layanan
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <p className="text-2xl md:text-3xl font-bold text-primary-500">1000+</p>
                  <p className="text-sm text-secondary-500">Happy Patients</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-2xl md:text-3xl font-bold text-primary-500">10+</p>
                  <p className="text-sm text-secondary-500">Experienced Dentists</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-2xl md:text-3xl font-bold text-primary-500">Modern</p>
                  <p className="text-sm text-secondary-500">Equipment</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden lg:block">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=700&fit=crop"
                  alt="Modern Dental Clinic"
                  className="rounded-3xl shadow-2xl shadow-secondary-900/20"
                />
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl shadow-secondary-900/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-accent-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-secondary-800">Sterilisasi 100%</p>
                      <p className="text-sm text-secondary-500">Standar Internasional</p>
                    </div>
                  </div>
                </div>
                {/* Rating Card */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl shadow-secondary-900/10">
                  <div className="flex items-center gap-2 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm font-medium text-secondary-700">4.9/5 Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
              Layanan Kami
            </span>
            <h2 className="section-title">Perawatan Gigi Lengkap</h2>
            <p className="section-subtitle">
              Dari perawatan rutin hingga prosedur kosmetik, kami siap membantu Anda mendapatkan senyum terbaik
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="card card-hover group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                    <service.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-lg text-secondary-800 mb-1">
                      {service.name}
                    </h3>
                    <p className="text-primary-500 font-semibold mb-2">{service.price}</p>
                    <p className="text-secondary-500 text-sm">{service.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link to="/services" className="btn-primary">
              Lihat Semua Layanan
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-gradient-to-b from-mint to-white">
        <div className="container-custom mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-accent-100 text-accent-600 text-sm font-medium rounded-full mb-4">
              Mengapa Kami
            </span>
            <h2 className="section-title">Mengapa Pilih Gigi Cemerlang?</h2>
            <p className="section-subtitle">
              Kami berkomitmen memberikan pelayanan terbaik dengan standar internasional
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-secondary-900/5 group-hover:shadow-xl group-hover:shadow-primary-500/10 group-hover:-translate-y-1 transition-all duration-300">
                  <feature.icon className="w-10 h-10 text-primary-500" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-secondary-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Doctors Section */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
              Tim Dokter
            </span>
            <h2 className="section-title">Dokter Gigi Berpengalaman</h2>
            <p className="section-subtitle">
              Tim dokter profesional dengan berbagai spesialisasi siap melayani Anda
            </p>
          </div>

          {/* Doctors Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {doctors.map((doctor, index) => (
              <div key={index} className="card card-hover text-center group">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-primary-100 group-hover:ring-primary-200 transition-all">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-heading font-semibold text-lg text-secondary-800 mb-1">
                  {doctor.name}
                </h3>
                <p className="text-primary-500 font-medium">{doctor.specialty}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link to="/doctors" className="btn-secondary">
              Lihat Tim Dokter
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gradient-to-b from-primary-50 to-white">
        <div className="container-custom mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
              Testimoni
            </span>
            <h2 className="section-title">Kata Pasien Kami</h2>
            <p className="section-subtitle">
              Kepuasan pasien adalah prioritas utama kami
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                {/* Quote */}
                <p className="text-secondary-600 mb-6 leading-relaxed">"{testimonial.text}"</p>
                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-secondary-800">{testimonial.name}</p>
                    <p className="text-sm text-secondary-500">{testimonial.service}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Section */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-white">
              <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm text-sm font-medium rounded-full mb-4">
                Promo Bulan Ini
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Promo Spesial untuk Anda!
              </h2>
              <div className="space-y-4 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-lg">Scaling + Polishing</p>
                      <p className="text-white/80 text-sm">Pembersihan karang gigi lengkap</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 line-through text-sm">Rp 300.000</p>
                      <p className="font-bold text-xl">Rp 200.000</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-lg">Konsultasi Gratis</p>
                      <p className="text-white/80 text-sm">Untuk pasien baru</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xl text-accent-300">FREE</p>
                    </div>
                  </div>
                </div>
              </div>
              <a
                href="https://wa.me/628123456789?text=Halo, saya ingin claim promo bulan ini"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-500 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300 shadow-lg"
              >
                Claim Promo Sekarang
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>

            {/* Image */}
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=500&h=400&fit=crop"
                alt="Dental Promo"
                className="rounded-2xl shadow-2xl shadow-secondary-900/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Location Preview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-xl shadow-secondary-900/10 h-80 lg:h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gigi Cemerlang Location"
              ></iframe>
            </div>

            {/* Info */}
            <div>
              <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
                Lokasi Kami
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-6">
                Kunjungi Klinik Kami
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-800 mb-1">Alamat</h4>
                    <p className="text-secondary-600">
                      Ruko Kemang Square No. 15<br />
                      Jl. Kemang Raya, Jakarta Selatan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-800 mb-1">Jam Operasional</h4>
                    <p className="text-secondary-600">
                      Senin - Jumat: 09:00 - 21:00<br />
                      Sabtu: 09:00 - 17:00<br />
                      Minggu: 10:00 - 15:00
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-800 mb-1">Telepon</h4>
                    <p className="text-secondary-600">021-555-GIGI</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn-primary">
                Lihat Detail & Directions
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
