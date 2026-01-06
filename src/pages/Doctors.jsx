import { Link } from 'react-router-dom'
import { GraduationCap, Award, Clock, ArrowRight, Phone } from 'lucide-react'

const doctors = [
  {
    name: 'drg. Andika Wijaya, Sp.KG',
    specialty: 'Konservasi Gigi',
    education: 'FKG Universitas Indonesia, Spesialis UI',
    experience: '15 tahun',
    expertise: ['Perawatan saluran akar', 'Tambal gigi estetik', 'Restorasi gigi'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    schedule: 'Senin, Rabu, Jumat: 09:00 - 17:00',
  },
  {
    name: 'drg. Sarah Putri, Sp.Ort',
    specialty: 'Ortodonti',
    education: 'FKG Universitas Padjajaran, Spesialis UNPAD',
    experience: '12 tahun',
    expertise: ['Kawat gigi konvensional', 'Invisalign', 'Clear aligner'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    schedule: 'Selasa, Kamis, Sabtu: 10:00 - 18:00',
  },
  {
    name: 'drg. Budi Santoso, Sp.BM',
    specialty: 'Bedah Mulut',
    education: 'FKG Universitas Airlangga, Spesialis UNAIR',
    experience: '14 tahun',
    expertise: ['Cabut gigi bungsu', 'Implant gigi', 'Bedah minor'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face',
    schedule: 'Senin, Selasa, Jumat: 13:00 - 21:00',
  },
  {
    name: 'drg. Maya Indah, Sp.KGA',
    specialty: 'Kedokteran Gigi Anak',
    education: 'FKG Universitas Trisakti, Spesialis UI',
    experience: '10 tahun',
    expertise: ['Perawatan gigi anak', 'Fissure sealant', 'Fluoride treatment'],
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    schedule: 'Senin - Jumat: 09:00 - 15:00, Sabtu: 09:00 - 13:00',
  },
  {
    name: 'drg. Reno Pratama, Sp.Pros',
    specialty: 'Prosthodonti',
    education: 'FKG Universitas Gadjah Mada, Spesialis UGM',
    experience: '11 tahun',
    expertise: ['Crown & bridge', 'Gigi tiruan', 'Implant restoration'],
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
    schedule: 'Rabu, Kamis, Sabtu: 10:00 - 18:00',
  },
  {
    name: 'drg. Lisa Chen',
    specialty: 'Dokter Gigi Umum',
    education: 'FKG Universitas Indonesia',
    experience: '8 tahun',
    expertise: ['Scaling & polishing', 'Tambal gigi', 'Kosmetik gigi dasar'],
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=400&fit=crop&crop=face',
    schedule: 'Senin - Jumat: 09:00 - 21:00',
  },
  {
    name: 'drg. Ahmad Fauzi, Sp.Perio',
    specialty: 'Periodonti',
    education: 'FKG Universitas Hasanuddin, Spesialis UNHAS',
    experience: '9 tahun',
    expertise: ['Perawatan gusi', 'Scaling deep', 'Bedah periodontal'],
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&h=400&fit=crop&crop=face',
    schedule: 'Selasa, Kamis: 14:00 - 20:00',
  },
  {
    name: 'drg. Dewi Anggraini',
    specialty: 'Dokter Gigi Umum',
    education: 'FKG Universitas Padjajaran',
    experience: '6 tahun',
    expertise: ['Bleaching', 'Veneer composite', 'Estetik gigi'],
    image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400&h=400&fit=crop&crop=face',
    schedule: 'Senin, Rabu, Jumat: 14:00 - 21:00, Minggu: 10:00 - 15:00',
  },
]

export default function Doctors() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-mint via-primary-50 to-accent-50">
        <div className="container-custom mx-auto text-center">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded-full mb-4">
            Tim Dokter
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-800 mb-6">
            <span className="gradient-text">Tim Dokter</span> Kami
          </h1>
          <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Dokter gigi berpengalaman dengan berbagai spesialisasi, siap memberikan
            perawatan terbaik untuk kesehatan gigi Anda dan keluarga.
          </p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {doctors.map((doctor, index) => (
              <div key={index} className="card card-hover group">
                {/* Photo */}
                <div className="w-full aspect-square rounded-xl overflow-hidden mb-6 ring-4 ring-primary-100 group-hover:ring-primary-200 transition-all">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="font-heading font-semibold text-lg text-secondary-800 mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-primary-500 font-medium mb-4">{doctor.specialty}</p>

                  {/* Details */}
                  <div className="space-y-3 text-left border-t border-secondary-100 pt-4">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-4 h-4 text-secondary-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-secondary-600">{doctor.education}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Award className="w-4 h-4 text-secondary-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-secondary-600">{doctor.experience} pengalaman</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-secondary-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-secondary-600">{doctor.schedule}</span>
                    </div>
                  </div>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {doctor.expertise.map((exp, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-primary-50 text-primary-600 text-xs rounded-full"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="container-custom mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ingin Konsultasi dengan Dokter Kami?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Pilih dokter sesuai kebutuhan perawatan Anda dan booking appointment sekarang.
            Kami siap membantu!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/628123456789?text=Halo, saya ingin booking dengan dokter"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-500 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300 shadow-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              Booking via WhatsApp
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
