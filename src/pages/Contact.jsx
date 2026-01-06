import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
  User,
  Calendar,
  FileText
} from 'lucide-react'

const services = [
  'Konsultasi & Pemeriksaan',
  'Pembersihan Karang Gigi (Scaling)',
  'Tambal Gigi',
  'Cabut Gigi',
  'Perawatan Saluran Akar',
  'Bleaching/Whitening',
  'Veneer Gigi',
  'Kawat Gigi/Behel',
  'Invisalign/Clear Aligner',
  'Crown/Mahkota Gigi',
  'Implant Gigi',
  'Perawatan Gigi Anak',
  'Lainnya',
]

const doctors = [
  'Tidak ada preferensi',
  'drg. Andika Wijaya, Sp.KG',
  'drg. Sarah Putri, Sp.Ort',
  'drg. Budi Santoso, Sp.BM',
  'drg. Maya Indah, Sp.KGA',
  'drg. Reno Pratama, Sp.Pros',
  'drg. Lisa Chen',
  'drg. Ahmad Fauzi, Sp.Perio',
  'drg. Dewi Anggraini',
]

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00',
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    doctor: '',
    date: '',
    time: '',
    notes: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, you would send this to a backend
    console.log('Form submitted:', formData)
    setIsSubmitted(true)

    // Create WhatsApp message
    const message = `Halo, saya ingin booking appointment:

Nama: ${formData.name}
No. HP: ${formData.phone}
Email: ${formData.email}
Layanan: ${formData.service}
Dokter: ${formData.doctor}
Tanggal: ${formData.date}
Waktu: ${formData.time}
Catatan: ${formData.notes || '-'}`

    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-mint via-primary-50 to-accent-50">
        <div className="container-custom mx-auto text-center">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
            Kontak
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-800 mb-6">
            Hubungi & <span className="gradient-text">Kunjungi Kami</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Kami siap membantu Anda mendapatkan perawatan gigi terbaik.
            Booking appointment atau kunjungi klinik kami langsung!
          </p>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="py-8 bg-white border-b border-secondary-100">
        <div className="container-custom mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-accent-50 rounded-2xl hover:bg-accent-100 transition-colors group"
            >
              <div className="w-14 h-14 bg-accent-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-semibold text-secondary-800">WhatsApp</p>
                <p className="text-accent-600 font-medium">0812-3456-789</p>
                <p className="text-sm text-secondary-500">Respon tercepat!</p>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:021555GIGI"
              className="flex items-center gap-4 p-6 bg-primary-50 rounded-2xl hover:bg-primary-100 transition-colors group"
            >
              <div className="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-semibold text-secondary-800">Telepon</p>
                <p className="text-primary-600 font-medium">021-555-GIGI</p>
                <p className="text-sm text-secondary-500">Senin - Minggu</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:hello@gigicemerlang.com"
              className="flex items-center gap-4 p-6 bg-secondary-50 rounded-2xl hover:bg-secondary-100 transition-colors group"
            >
              <div className="w-14 h-14 bg-secondary-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-semibold text-secondary-800">Email</p>
                <p className="text-secondary-700 font-medium">hello@gigicemerlang.com</p>
                <p className="text-sm text-secondary-500">Respon 1x24 jam</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Booking Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary-800 mb-6">
                Booking Online
              </h2>

              {isSubmitted ? (
                <div className="card text-center py-12">
                  <div className="w-20 h-20 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-accent-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-800 mb-2">
                    Booking Berhasil Dikirim!
                  </h3>
                  <p className="text-secondary-600 mb-6">
                    Anda akan diarahkan ke WhatsApp untuk konfirmasi.
                    Tim kami akan menghubungi Anda segera.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-secondary"
                  >
                    Buat Booking Lagi
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card">
                  <div className="space-y-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Nama Lengkap *
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Masukkan nama lengkap"
                          className="w-full pl-12 pr-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone & Email */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          No. HP / WhatsApp *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="08xx-xxxx-xxxx"
                            className="w-full pl-12 pr-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          Email
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="email@contoh.com"
                            className="w-full pl-12 pr-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Service */}
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Layanan yang Diinginkan *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white"
                      >
                        <option value="">Pilih layanan</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Doctor */}
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Preferensi Dokter (Opsional)
                      </label>
                      <select
                        name="doctor"
                        value={formData.doctor}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white"
                      >
                        <option value="">Pilih dokter</option>
                        {doctors.map((doctor) => (
                          <option key={doctor} value={doctor}>
                            {doctor}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date & Time */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          Tanggal Preferensi *
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full pl-12 pr-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          Waktu Preferensi *
                        </label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white"
                        >
                          <option value="">Pilih waktu</option>
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Keluhan / Catatan
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-4 top-4 w-5 h-5 text-secondary-400" />
                        <textarea
                          name="notes"
                          value={formData.notes}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Jelaskan keluhan atau catatan khusus..."
                          className="w-full pl-12 pr-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all resize-none"
                        ></textarea>
                      </div>
                    </div>

                    {/* Submit */}
                    <button type="submit" className="btn-primary w-full py-4">
                      <Send className="w-5 h-5 mr-2" />
                      Kirim Booking
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Location Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary-800 mb-6">
                Lokasi & Jam Operasional
              </h2>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden shadow-lg mb-8 h-64">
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

              {/* Info Cards */}
              <div className="space-y-6">
                {/* Address */}
                <div className="card">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-secondary-800 mb-1">Alamat</h3>
                      <p className="text-secondary-600">
                        <strong>Gigi Cemerlang Dental Clinic</strong><br />
                        Ruko Kemang Square No. 15<br />
                        Jl. Kemang Raya, Jakarta Selatan 12730
                      </p>
                      <a
                        href="https://goo.gl/maps/xxx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-primary-500 hover:text-primary-600 font-medium text-sm mt-2"
                      >
                        Buka di Google Maps
                        <Send className="w-4 h-4 ml-1" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="card">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-accent-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-secondary-800 mb-3">Jam Operasional</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-secondary-600">Senin - Jumat</span>
                          <span className="font-medium text-secondary-800">09:00 - 21:00</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-secondary-600">Sabtu</span>
                          <span className="font-medium text-secondary-800">09:00 - 17:00</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-secondary-600">Minggu</span>
                          <span className="font-medium text-secondary-800">10:00 - 15:00</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Note */}
                <div className="bg-primary-50 rounded-xl p-4">
                  <p className="text-sm text-primary-700">
                    <strong>Tips:</strong> Untuk memastikan ketersediaan jadwal, disarankan
                    booking minimal H-1 sebelum kunjungan terutama di hari Sabtu dan Minggu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
