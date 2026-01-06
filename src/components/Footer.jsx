import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react'

const services = [
  { name: 'Pembersihan Gigi', path: '/services' },
  { name: 'Tambal Gigi', path: '/services' },
  { name: 'Veneer Gigi', path: '/services' },
  { name: 'Kawat Gigi', path: '/services' },
  { name: 'Implant Gigi', path: '/services' },
]

const quickLinks = [
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Tim Dokter', path: '/doctors' },
  { name: 'Testimoni', path: '/testimonials' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Kontak', path: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-secondary-800 text-white">
      {/* Main Footer */}
      <div className="container-custom mx-auto section-padding pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c-2.5 0-4.5 1.5-5.4 3.6-.6 1.5-.6 3 0 4.5l2.4 7.5c.3 1.2 1.5 2.4 3 2.4s2.7-1.2 3-2.4l2.4-7.5c.6-1.5.6-3 0-4.5C16.5 3.5 14.5 2 12 2z"/>
                </svg>
              </div>
              <div>
                <span className="font-heading font-bold text-xl">Gigi Cemerlang</span>
                <span className="block text-sm text-secondary-400">Dental Clinic</span>
              </div>
            </Link>
            <p className="text-secondary-400 mb-6 leading-relaxed">
              Senyum Sehat, Percaya Diri Meningkat. Klinik gigi modern dengan layanan lengkap untuk seluruh keluarga.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-700 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-700 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-700 rounded-lg flex items-center justify-center hover:bg-primary-500 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Layanan Populer</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.path}
                    className="text-secondary-400 hover:text-primary-400 transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Link Cepat</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-secondary-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <span className="text-secondary-400">
                  Ruko Kemang Square No. 15<br />
                  Jl. Kemang Raya, Jakarta Selatan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a href="tel:021555GIGI" className="text-secondary-400 hover:text-primary-400 transition-colors">
                  021-555-GIGI
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a href="mailto:hello@gigicemerlang.com" className="text-secondary-400 hover:text-primary-400 transition-colors">
                  hello@gigicemerlang.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <div className="text-secondary-400">
                  <p>Sen - Jum: 09:00 - 21:00</p>
                  <p>Sabtu: 09:00 - 17:00</p>
                  <p>Minggu: 10:00 - 15:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-700">
        <div className="container-custom mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-secondary-400 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Gigi Cemerlang Dental Clinic. All rights reserved.
            </p>
            <p className="text-secondary-400 text-sm">
              Created by <a href="https://creativism.id" target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:text-primary-300 transition-colors">Creativism</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
