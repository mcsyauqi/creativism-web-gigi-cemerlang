import { Link } from 'react-router-dom'
import { Star, Quote, Users, ThumbsUp, Award, ArrowRight, Phone } from 'lucide-react'

const stats = [
  { icon: Users, value: '10,000+', label: 'Pasien Terlayani' },
  { icon: Star, value: '4.9/5', label: 'Rating Google' },
  { icon: ThumbsUp, value: '95%', label: 'Pasien Recommend' },
]

const testimonials = [
  {
    name: 'Ibu Rina Susanti',
    service: 'Pasien Scaling',
    rating: 5,
    text: 'Saya takut ke dokter gigi sejak kecil. Tapi di Gigi Cemerlang, drg. Maya sangat sabar dan gentle. Sekarang rutin scaling setiap 6 bulan! Terima kasih sudah membuat pengalaman ke dokter gigi jadi menyenangkan.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    date: 'November 2024',
  },
  {
    name: 'Sinta Maharani',
    service: 'Pasien Veneer',
    rating: 5,
    text: 'Veneer gigi di sini hasilnya natural banget. Tidak kelihatan palsu sama sekali. Worth every penny! Sangat recommend untuk yang mau veneer. Pelayanannya juga ramah dan profesional.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    date: 'Oktober 2024',
  },
  {
    name: 'Bapak Hendra Wijaya',
    service: 'Pasien Implant',
    rating: 5,
    text: 'Proses implant gigi berjalan lancar. drg. Budi menjelaskan setiap langkah dengan detail sehingga saya tidak merasa cemas. Hasilnya sempurna seperti gigi asli! Sangat puas dengan pelayanannya.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    date: 'September 2024',
  },
  {
    name: 'Dinda Pratiwi',
    service: 'Pasien Kawat Gigi',
    rating: 5,
    text: 'Sudah 1.5 tahun pakai behel di sini dan hasilnya luar biasa. drg. Sarah sangat teliti dan selalu update progress. Gigi saya sekarang sudah rata sempurna. Thank you Gigi Cemerlang!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    date: 'Agustus 2024',
  },
  {
    name: 'Ibu Kartini',
    service: 'Pasien Gigi Tiruan',
    rating: 5,
    text: 'Di usia 60 tahun, saya akhirnya punya gigi tiruan yang nyaman dipakai. drg. Reno sangat sabar mengukur dan fitting sampai pas. Sekarang bisa makan dengan normal lagi.',
    image: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=100&h=100&fit=crop&crop=face',
    date: 'September 2024',
  },
  {
    name: 'Kevin Anggara',
    service: 'Pasien Bleaching',
    rating: 5,
    text: 'Bleaching di sini hasilnya bagus banget, gigi jadi putih 5 shade lebih cerah! Prosesnya cepat dan tidak sakit. Sekarang lebih pede kalau foto dan presentasi.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    date: 'Oktober 2024',
  },
  {
    name: 'Ibu Linda Kusuma',
    service: 'Pasien Perawatan Anak',
    rating: 5,
    text: 'Anak saya yang tadinya takut ke dokter gigi, sekarang malah senang. drg. Maya sangat jago handle anak-anak. Ruangan anak juga colorful dan ada mainan.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
    date: 'November 2024',
  },
  {
    name: 'Bapak Agus Setiawan',
    service: 'Pasien Cabut Gigi Bungsu',
    rating: 5,
    text: 'Takut banget mau cabut gigi bungsu karena dengar-dengar sakitnya luar biasa. Tapi di sini prosesnya cepat dan hampir tidak terasa sakit. drg. Budi memang ahlinya!',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    date: 'Agustus 2024',
  },
  {
    name: 'Natasha Chen',
    service: 'Pasien Invisalign',
    rating: 5,
    text: 'Pilih Invisalign karena tidak mau kelihatan pakai behel. Hasilnya amazing! Dalam 10 bulan gigi sudah rata. drg. Sarah sangat profesional dan selalu available untuk konsultasi.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    date: 'Oktober 2024',
  },
  {
    name: 'Bapak Rudi Hartono',
    service: 'Pasien Saluran Akar',
    rating: 5,
    text: 'Gigi saya sudah infeksi parah dan hampir di cabut. Untung drg. Andika bisa selamatkan dengan perawatan saluran akar. Prosesnya memang lama tapi hasilnya worth it!',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
    date: 'September 2024',
  },
  {
    name: 'Maya Sari',
    service: 'Pasien Scaling Rutin',
    rating: 5,
    text: 'Sudah 3 tahun jadi pasien di sini untuk scaling rutin. Pelayanannya konsisten bagus, dokter dan staffnya ramah. Harga juga reasonable untuk kualitas yang didapat.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face',
    date: 'November 2024',
  },
  {
    name: 'Ibu Susanti',
    service: 'Pasien Crown Gigi',
    rating: 5,
    text: 'Crown gigi saya dibuat dengan sangat presisi oleh drg. Reno. Warnanya matching sempurna dengan gigi asli. Sekarang tidak ada yang tau kalau itu crown. Terima kasih!',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
    date: 'Oktober 2024',
  },
]

export default function Testimonials() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-mint via-primary-50 to-accent-50">
        <div className="container-custom mx-auto text-center">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
            Testimoni
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-800 mb-6">
            Kata <span className="gradient-text">Pasien Kami</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Kepuasan pasien adalah kebanggaan kami. Berikut adalah cerita dan pengalaman
            mereka setelah mendapatkan perawatan di Gigi Cemerlang.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-secondary-100">
        <div className="container-custom mx-auto px-4 md:px-8">
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary-500" />
                </div>
                <p className="text-3xl md:text-4xl font-bold text-primary-500 mb-1">{stat.value}</p>
                <p className="text-secondary-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding bg-gradient-to-b from-white to-mint">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card relative">
                {/* Quote Icon */}
                <div className="absolute -top-3 -left-3 w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                  <Quote className="w-5 h-5 text-white" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4 pt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-secondary-600 mb-6 leading-relaxed">"{testimonial.text}"</p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-secondary-100">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-secondary-800">{testimonial.name}</p>
                    <p className="text-sm text-secondary-500">{testimonial.service}</p>
                  </div>
                  <span className="text-xs text-secondary-400">{testimonial.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Review CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Sudah Pernah Perawatan di Gigi Cemerlang?
            </h2>
            <p className="text-white/90 mb-8 max-w-xl mx-auto">
              Bagikan pengalaman Anda! Review Anda sangat berarti bagi kami dan membantu
              pasien lain dalam memilih klinik gigi terpercaya.
            </p>
            <a
              href="https://g.page/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-500 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300 shadow-lg"
            >
              <Star className="w-5 h-5 mr-2" />
              Tulis Review di Google
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary-800">
        <div className="container-custom mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siap Menjadi Bagian dari Cerita Sukses Kami?
          </h2>
          <p className="text-secondary-300 text-lg mb-8 max-w-2xl mx-auto">
            Ribuan pasien telah mempercayakan kesehatan gigi mereka kepada kami.
            Sekarang giliran Anda!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Phone className="w-5 h-5 mr-2" />
              Booking Appointment
            </a>
            <Link to="/services" className="btn-secondary bg-transparent border-white text-white hover:bg-white/10">
              Lihat Layanan
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
