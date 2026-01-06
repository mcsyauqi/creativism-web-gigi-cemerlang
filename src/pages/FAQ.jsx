import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, HelpCircle, Stethoscope, CreditCard, ArrowRight, Phone, MessageCircle } from 'lucide-react'

const faqCategories = [
  {
    id: 'umum',
    icon: HelpCircle,
    title: 'Pertanyaan Umum',
    faqs: [
      {
        question: 'Apakah bisa datang tanpa appointment?',
        answer: 'Kami menerima walk-in patients, namun sangat disarankan untuk membuat appointment terlebih dahulu melalui WhatsApp atau telepon untuk memastikan ketersediaan dokter dan menghindari waktu tunggu yang lama. Pasien dengan appointment akan diprioritaskan.',
      },
      {
        question: 'Berapa lama waktu tunggu rata-rata?',
        answer: 'Untuk pasien yang sudah appointment, waktu tunggu rata-rata 10-15 menit. Untuk walk-in patients, waktu tunggu bisa 30-60 menit tergantung kepadatan klinik. Kami selalu berusaha melayani tepat waktu.',
      },
      {
        question: 'Apakah Gigi Cemerlang menerima asuransi?',
        answer: 'Ya, kami menerima berbagai asuransi kesehatan seperti Prudential, AXA, Allianz, Cigna, dan beberapa asuransi lainnya. Silakan konfirmasi terlebih dahulu dengan pihak asuransi Anda mengenai coverage untuk perawatan gigi.',
      },
      {
        question: 'Apakah ada parkir yang tersedia?',
        answer: 'Ya, tersedia parkir mobil dan motor di area Ruko Kemang Square. Parkir gratis untuk pasien Gigi Cemerlang selama durasi perawatan.',
      },
      {
        question: 'Apakah klinik buka pada hari libur?',
        answer: 'Pada hari libur nasional, klinik tutup. Namun untuk keadaan darurat, Anda bisa menghubungi nomor WhatsApp kami dan kami akan berusaha membantu atau merujuk ke fasilitas kesehatan yang buka.',
      },
    ],
  },
  {
    id: 'perawatan',
    icon: Stethoscope,
    title: 'Seputar Perawatan',
    faqs: [
      {
        question: 'Apakah scaling (pembersihan karang gigi) sakit?',
        answer: 'Scaling modern menggunakan ultrasonic scaler yang umumnya tidak menyebabkan rasa sakit. Anda mungkin merasa sedikit tidak nyaman atau ngilu pada gigi yang sensitif. Jika diperlukan, kami dapat memberikan anastesi topikal untuk kenyamanan Anda.',
      },
      {
        question: 'Berapa kali harus scaling dalam setahun?',
        answer: 'Untuk menjaga kesehatan gigi dan gusi optimal, disarankan melakukan scaling setiap 6 bulan sekali. Namun, frekuensi bisa berbeda tergantung kondisi gigi masing-masing individu. Dokter akan memberikan rekomendasi yang tepat setelah pemeriksaan.',
      },
      {
        question: 'Apakah bleaching/whitening aman untuk gigi?',
        answer: 'Ya, bleaching yang dilakukan oleh profesional dengan bahan dan teknik yang tepat sangat aman. Kami menggunakan produk bleaching berkualitas tinggi dengan konsentrasi yang sesuai. Efek samping seperti sensitivitas gigi biasanya bersifat sementara.',
      },
      {
        question: 'Berapa lama waktu pemakaian kawat gigi?',
        answer: 'Durasi perawatan ortodonti bervariasi tergantung tingkat keparahan kasus, biasanya antara 1-3 tahun. Untuk kasus ringan bisa lebih cepat, sekitar 6-12 bulan. Dokter ortodonti kami akan memberikan estimasi waktu setelah pemeriksaan awal.',
      },
      {
        question: 'Apakah cabut gigi bungsu berbahaya?',
        answer: 'Pencabutan gigi bungsu adalah prosedur yang umum dan aman jika dilakukan oleh dokter gigi spesialis bedah mulut yang berpengalaman. Kami menggunakan teknik modern dan anastesi yang efektif untuk meminimalisir rasa sakit dan komplikasi.',
      },
      {
        question: 'Berapa lama hasil veneer bisa bertahan?',
        answer: 'Veneer porcelain dapat bertahan 10-15 tahun dengan perawatan yang baik, sedangkan veneer composite sekitar 5-7 tahun. Hindari menggigit benda keras dan lakukan pemeriksaan rutin untuk hasil yang optimal.',
      },
      {
        question: 'Apakah implant gigi terasa seperti gigi asli?',
        answer: 'Ya! Implant gigi dirancang untuk terasa dan berfungsi seperti gigi asli. Setelah masa penyembuhan (3-6 bulan), implant akan menyatu dengan tulang rahang dan Anda dapat mengunyah dengan normal tanpa rasa tidak nyaman.',
      },
    ],
  },
  {
    id: 'biaya',
    icon: CreditCard,
    title: 'Seputar Biaya',
    faqs: [
      {
        question: 'Apakah bisa bayar dengan cicilan?',
        answer: 'Ya, untuk perawatan dengan biaya di atas Rp 5.000.000, kami menyediakan opsi cicilan 0% hingga 12 bulan dengan kartu kredit BCA, Mandiri, dan BNI. Untuk pembayaran tunai, tersedia juga opsi pembayaran bertahap sesuai progress perawatan.',
      },
      {
        question: 'Apakah harga sudah termasuk obat?',
        answer: 'Untuk beberapa perawatan seperti cabut gigi dan perawatan saluran akar, harga sudah termasuk obat standar (antibiotik dan anti nyeri). Untuk kasus khusus yang memerlukan obat tambahan, akan diinformasikan sebelumnya.',
      },
      {
        question: 'Apakah konsultasi dikenakan biaya?',
        answer: 'Untuk pasien baru, konsultasi pertama GRATIS sebagai bagian dari promo kami. Untuk konsultasi lanjutan atau pasien yang sudah pernah berobat, biaya konsultasi Rp 100.000 dan dapat dipotong dari biaya perawatan jika langsung melakukan tindakan.',
      },
      {
        question: 'Metode pembayaran apa saja yang diterima?',
        answer: 'Kami menerima pembayaran tunai, debit card (semua bank), credit card (Visa, Mastercard, JCB), QRIS, transfer bank, dan e-wallet (GoPay, OVO, DANA, ShopeePay).',
      },
      {
        question: 'Apakah ada biaya tambahan tersembunyi?',
        answer: 'Tidak ada biaya tersembunyi. Sebelum perawatan, dokter akan menjelaskan rincian biaya secara transparan. Jika ada penemuan kondisi tambahan saat perawatan, kami akan konfirmasi terlebih dahulu sebelum melanjutkan.',
      },
    ],
  },
]

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="border-b border-secondary-100 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-left group"
      >
        <span className="font-medium text-secondary-800 group-hover:text-primary-500 transition-colors pr-4">
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-secondary-400 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-primary-500' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-secondary-600 leading-relaxed">{faq.answer}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState({})

  const toggleItem = (categoryId, index) => {
    const key = `${categoryId}-${index}`
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-mint via-primary-50 to-accent-50">
        <div className="container-custom mx-auto text-center">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
            FAQ
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-800 mb-6">
            <span className="gradient-text">Pertanyaan</span> yang Sering Diajukan
          </h1>
          <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Temukan jawaban atas pertanyaan umum seputar layanan, perawatan, dan biaya
            di Gigi Cemerlang Dental Clinic.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-4xl">
          {faqCategories.map((category) => (
            <div key={category.id} id={category.id} className="mb-12 last:mb-0">
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-primary-500" />
                </div>
                <h2 className="text-2xl font-bold text-secondary-800">{category.title}</h2>
              </div>

              {/* FAQ Items */}
              <div className="card">
                {category.faqs.map((faq, index) => (
                  <FAQItem
                    key={index}
                    faq={faq}
                    isOpen={openItems[`${category.id}-${index}`]}
                    onClick={() => toggleItem(category.id, index)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section-padding bg-gradient-to-b from-mint to-white">
        <div className="container-custom mx-auto text-center">
          <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-10 h-10 text-primary-500" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-800 mb-4">
            Masih Ada Pertanyaan?
          </h2>
          <p className="text-secondary-600 text-lg mb-8 max-w-xl mx-auto">
            Tim customer service kami siap membantu menjawab pertanyaan Anda.
            Jangan ragu untuk menghubungi kami!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/628123456789?text=Halo, saya ingin bertanya tentang..."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Phone className="w-5 h-5 mr-2" />
              Hubungi via WhatsApp
            </a>
            <Link to="/contact" className="btn-secondary">
              Lihat Kontak Lainnya
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
