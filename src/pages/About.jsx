import { Link } from 'react-router-dom'
import {
  Heart,
  Award,
  BookOpen,
  Shield,
  CheckCircle,
  ArrowRight,
  Users,
  Calendar,
  Target
} from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Patient First',
    desc: 'Kenyamanan dan keamanan pasien adalah prioritas utama kami. Setiap perawatan dirancang dengan mempertimbangkan pengalaman terbaik bagi pasien.',
  },
  {
    icon: Award,
    title: 'Excellence',
    desc: 'Kami berkomitmen memberikan standar perawatan tertinggi dengan hasil yang memuaskan. Setiap prosedur dilakukan dengan presisi dan ketelitian.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    desc: 'Tim dokter kami selalu mengikuti perkembangan terbaru dalam dunia kedokteran gigi melalui seminar, workshop, dan pelatihan berkala.',
  },
]

const facilities = [
  {
    title: 'Ruang Tunggu Nyaman',
    desc: 'Desain modern dengan suasana tenang untuk mengurangi kecemasan sebelum perawatan',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop',
  },
  {
    title: 'Ruang Perawatan Modern',
    desc: 'Dilengkapi dental unit terbaru dengan teknologi ergonomis',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=400&h=300&fit=crop',
  },
  {
    title: 'Peralatan Sterilisasi',
    desc: 'Autoclave dan sterilisator standar rumah sakit untuk menjamin kebersihan',
    image: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?w=400&h=300&fit=crop',
  },
  {
    title: 'Digital X-Ray Room',
    desc: 'Radiografi digital dengan paparan radiasi minimal dan hasil instan',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=400&h=300&fit=crop',
  },
]

const certifications = [
  'Izin Operasional Kemenkes RI',
  'Member PDGI (Persatuan Dokter Gigi Indonesia)',
  'Sertifikasi ISO untuk Sterilisasi',
  'Certified Dental Equipment dari Manufacturer',
  'Tim Dokter Tersertifikasi Resmi',
]

const stats = [
  { value: '2015', label: 'Berdiri Sejak' },
  { value: '10,000+', label: 'Pasien Dilayani' },
  { value: '10+', label: 'Dokter Spesialis' },
  { value: '4.9/5', label: 'Rating Google' },
]

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-mint via-primary-50 to-accent-50">
        <div className="container-custom mx-auto text-center">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
            Tentang Kami
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-800 mb-6">
            Tentang <span className="gradient-text">Gigi Cemerlang</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Klinik gigi keluarga dengan standar internasional. Kami hadir untuk memberikan
            perawatan gigi berkualitas tinggi dengan pengalaman yang nyaman dan tidak menakutkan.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=500&fit=crop"
                alt="Our Story"
                className="rounded-2xl shadow-xl shadow-secondary-900/10"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl shadow-secondary-900/10">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Calendar className="w-8 h-8 text-primary-500" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-3xl text-primary-500">9+</p>
                    <p className="text-secondary-600">Tahun Pengalaman</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
                Cerita Kami
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-6">
                Perjalanan Kami Melayani Indonesia
              </h2>
              <div className="space-y-4 text-secondary-600 leading-relaxed">
                <p>
                  Gigi Cemerlang Dental Clinic didirikan pada tahun 2015 oleh drg. Andika Wijaya, Sp.KG
                  dengan satu visi besar: membuat perawatan gigi berkualitas menjadi accessible untuk semua orang.
                </p>
                <p>
                  Bermula dari satu ruang praktik kecil, kini kami telah berkembang menjadi klinik gigi
                  modern dengan lebih dari 10 dokter spesialis dan peralatan berteknologi tinggi.
                </p>
                <p>
                  Sejak berdiri, kami telah melayani lebih dari 10.000 pasien dari berbagai kalangan usia.
                  Kepercayaan pasien adalah motivasi utama kami untuk terus berkembang dan memberikan yang terbaik.
                </p>
              </div>

              <div className="flex items-center gap-4 mt-8">
                <Target className="w-6 h-6 text-primary-500 flex-shrink-0" />
                <p className="text-secondary-800 font-semibold">
                  Visi: Menjadi klinik gigi pilihan utama keluarga Indonesia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="container-custom mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <p className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</p>
                <p className="text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section-padding bg-mint">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-accent-100 text-accent-600 text-sm font-medium rounded-full mb-4">
              Nilai Kami
            </span>
            <h2 className="section-title">Nilai-Nilai yang Kami Pegang</h2>
            <p className="section-subtitle">
              Prinsip yang menjadi fondasi dalam setiap pelayanan kami
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-10 h-10 text-primary-500" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-secondary-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-secondary-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
              Fasilitas
            </span>
            <h2 className="section-title">Fasilitas Modern Kami</h2>
            <p className="section-subtitle">
              Dirancang untuk kenyamanan dan keamanan pasien
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, index) => (
              <div key={index} className="card card-hover p-0 overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-secondary-800 mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-secondary-500 text-sm">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="section-padding bg-gradient-to-b from-mint to-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <span className="inline-block px-4 py-1 bg-accent-100 text-accent-600 text-sm font-medium rounded-full mb-4">
                Sertifikasi
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-6">
                Legalitas & Sertifikasi
              </h2>
              <p className="text-secondary-600 mb-8 leading-relaxed">
                Kami beroperasi dengan izin resmi dan sertifikasi lengkap untuk menjamin
                keamanan dan kualitas pelayanan kepada seluruh pasien.
              </p>

              <ul className="space-y-4">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-accent-500" />
                    </div>
                    <span className="text-secondary-700">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=400&fit=crop"
                alt="Certifications"
                className="rounded-2xl shadow-xl shadow-secondary-900/10"
              />
              <div className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-xl shadow-secondary-900/10">
                <Shield className="w-12 h-12 text-primary-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary-800">
        <div className="container-custom mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siap Memulai Perjalanan Menuju Senyum Sehat?
          </h2>
          <p className="text-secondary-300 text-lg mb-8 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk konsultasi gratis dan mulai perawatan gigi Anda bersama tim profesional kami.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Booking Appointment
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
            <Link to="/contact" className="btn-secondary bg-transparent border-white text-white hover:bg-white/10">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
