import { Link } from 'react-router-dom'
import {
  Stethoscope,
  Baby,
  Sparkles,
  Smile,
  Crown,
  ArrowRight,
  Phone,
  Info
} from 'lucide-react'

const serviceCategories = [
  {
    id: 'umum',
    icon: Stethoscope,
    title: 'Perawatan Umum',
    color: 'primary',
    services: [
      {
        name: 'Konsultasi & Pemeriksaan',
        price: 'Rp 100.000',
        desc: 'Pemeriksaan menyeluruh kondisi gigi dan mulut, termasuk rekomendasi perawatan yang diperlukan.',
      },
      {
        name: 'Pembersihan Karang Gigi (Scaling)',
        price: 'Rp 250.000',
        desc: 'Membersihkan plak dan karang gigi dengan ultrasonic scaler. Direkomendasikan setiap 6 bulan.',
      },
      {
        name: 'Tambal Gigi',
        price: 'Rp 150.000 - 500.000',
        desc: 'Penambalan gigi berlubang dengan composite filling berwarna natural sesuai gigi asli.',
      },
      {
        name: 'Cabut Gigi',
        price: 'Rp 200.000 - 1.000.000',
        desc: 'Pencabutan gigi dengan anastesi modern untuk meminimalisir rasa sakit.',
      },
      {
        name: 'Perawatan Saluran Akar',
        price: 'Rp 1.500.000 - 3.000.000',
        desc: 'Perawatan untuk gigi yang mengalami infeksi atau kerusakan pada saraf gigi.',
      },
    ],
  },
  {
    id: 'anak',
    icon: Baby,
    title: 'Perawatan Anak',
    color: 'accent',
    services: [
      {
        name: 'Pemeriksaan Gigi Anak',
        price: 'Rp 100.000',
        desc: 'Pemeriksaan khusus anak dengan pendekatan ramah dan tidak menakutkan.',
      },
      {
        name: 'Fissure Sealant',
        price: 'Rp 150.000/gigi',
        desc: 'Pelapisan pada permukaan gigi untuk mencegah gigi berlubang.',
      },
      {
        name: 'Fluoride Treatment',
        price: 'Rp 200.000',
        desc: 'Aplikasi fluoride untuk memperkuat email gigi dan mencegah karies.',
      },
      {
        name: 'Tambal Gigi Anak',
        price: 'Rp 150.000',
        desc: 'Penambalan gigi susu dengan bahan yang aman untuk anak.',
      },
    ],
  },
  {
    id: 'kosmetik',
    icon: Sparkles,
    title: 'Kosmetik Gigi',
    color: 'primary',
    services: [
      {
        name: 'Bleaching/Whitening',
        price: 'Rp 2.500.000',
        desc: 'Pemutihan gigi profesional, hasilnya gigi lebih putih 3-8 shade dalam 1 sesi.',
      },
      {
        name: 'Veneer Gigi',
        price: 'Rp 3.000.000 - 7.000.000/gigi',
        desc: 'Lapisan tipis porcelain atau composite untuk memperbaiki bentuk dan warna gigi.',
      },
      {
        name: 'Bonding',
        price: 'Rp 500.000 - 1.000.000',
        desc: 'Perbaikan gigi retak atau patah dengan resin composite.',
      },
    ],
  },
  {
    id: 'ortodonti',
    icon: Smile,
    title: 'Ortodonti (Kawat Gigi)',
    color: 'accent',
    services: [
      {
        name: 'Behel Metal',
        price: 'Rp 8.000.000 - 15.000.000',
        desc: 'Kawat gigi metal konvensional, efektif untuk berbagai kasus maloklusi.',
      },
      {
        name: 'Behel Ceramic',
        price: 'Rp 12.000.000 - 20.000.000',
        desc: 'Kawat gigi dengan bracket keramik berwarna mirip gigi, lebih estetik.',
      },
      {
        name: 'Invisalign/Clear Aligner',
        price: 'Rp 25.000.000 - 50.000.000',
        desc: 'Aligner transparan yang hampir tidak terlihat. Bisa dilepas saat makan.',
      },
    ],
  },
  {
    id: 'prosthodonti',
    icon: Crown,
    title: 'Prosthodonti',
    color: 'primary',
    services: [
      {
        name: 'Gigi Tiruan Lepasan',
        price: 'Rp 1.500.000 - 5.000.000',
        desc: 'Gigi palsu yang dapat dilepas-pasang untuk mengganti gigi yang hilang.',
      },
      {
        name: 'Crown/Mahkota Gigi',
        price: 'Rp 2.500.000 - 5.000.000',
        desc: 'Selubung gigi untuk melindungi gigi yang rusak atau setelah perawatan saluran akar.',
      },
      {
        name: 'Bridge',
        price: 'Rp 5.000.000 - 15.000.000',
        desc: 'Gigi tiruan permanen yang ditopang oleh gigi sebelahnya.',
      },
      {
        name: 'Implant Gigi',
        price: 'Rp 15.000.000 - 25.000.000',
        desc: 'Penggantian akar gigi dengan titanium yang ditanam di tulang rahang.',
      },
    ],
  },
]

export default function Services() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-mint via-primary-50 to-accent-50">
        <div className="container-custom mx-auto text-center">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
            Layanan Kami
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-800 mb-6">
            Layanan <span className="gradient-text">Perawatan Gigi</span> Lengkap
          </h1>
          <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Dari perawatan rutin hingga prosedur kosmetik dan ortodonti,
            kami menyediakan layanan komprehensif untuk seluruh keluarga.
          </p>
        </div>
      </section>

      {/* Services Navigation */}
      <section className="sticky top-20 z-40 bg-white shadow-md">
        <div className="container-custom mx-auto px-4 md:px-8">
          <div className="flex gap-2 py-4 overflow-x-auto scrollbar-hide">
            {serviceCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="flex items-center gap-2 px-4 py-2 bg-primary-50 hover:bg-primary-100 rounded-lg text-primary-600 whitespace-nowrap transition-colors"
              >
                <category.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{category.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          {serviceCategories.map((category, catIndex) => (
            <div
              key={category.id}
              id={category.id}
              className={`${catIndex > 0 ? 'mt-16 pt-16 border-t border-secondary-100' : ''}`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  category.color === 'primary' ? 'bg-primary-100' : 'bg-accent-100'
                }`}>
                  <category.icon className={`w-7 h-7 ${
                    category.color === 'primary' ? 'text-primary-500' : 'text-accent-500'
                  }`} />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-secondary-800">
                    {category.title}
                  </h2>
                </div>
              </div>

              {/* Services Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service, index) => (
                  <div key={index} className="card card-hover">
                    <h3 className="font-heading font-semibold text-lg text-secondary-800 mb-2">
                      {service.name}
                    </h3>
                    <p className={`font-bold text-lg mb-3 ${
                      category.color === 'primary' ? 'text-primary-500' : 'text-accent-500'
                    }`}>
                      {service.price}
                    </p>
                    <p className="text-secondary-500 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Price Note */}
      <section className="py-8 bg-primary-50">
        <div className="container-custom mx-auto px-4 md:px-8">
          <div className="flex items-start gap-4 max-w-3xl mx-auto">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-primary-500" />
            </div>
            <div>
              <p className="text-secondary-700 font-medium mb-1">Catatan Penting</p>
              <p className="text-secondary-600 text-sm">
                Harga yang tertera dapat bervariasi tergantung pada kondisi dan kompleksitas kasus masing-masing pasien.
                Silakan lakukan konsultasi terlebih dahulu untuk mendapatkan estimasi biaya yang akurat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="container-custom mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Butuh Konsultasi?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Tim dokter kami siap membantu menentukan perawatan terbaik untuk kondisi gigi Anda.
            Konsultasi gratis untuk pasien baru!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/628123456789?text=Halo, saya ingin konsultasi tentang layanan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-500 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300 shadow-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              Hubungi via WhatsApp
            </a>
            <Link to="/contact" className="btn-secondary bg-transparent border-white text-white hover:bg-white/10">
              Booking Online
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
