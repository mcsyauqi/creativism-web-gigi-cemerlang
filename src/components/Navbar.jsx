import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Tentang', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Dokter', path: '/doctors' },
  { name: 'Testimoni', path: '/testimonials' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Kontak', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-secondary-900/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-xl group-hover:shadow-primary-500/30 transition-all duration-300">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2c-2.5 0-4.5 1.5-5.4 3.6-.6 1.5-.6 3 0 4.5l2.4 7.5c.3 1.2 1.5 2.4 3 2.4s2.7-1.2 3-2.4l2.4-7.5c.6-1.5.6-3 0-4.5C16.5 3.5 14.5 2 12 2z"/>
              </svg>
            </div>
            <div className="hidden sm:block">
              <span className="font-heading font-bold text-lg text-secondary-800">
                Gigi Cemerlang
              </span>
              <span className="block text-xs text-secondary-500 -mt-0.5">Dental Clinic</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'text-primary-500 bg-primary-50'
                    : 'text-secondary-600 hover:text-primary-500 hover:bg-primary-50/50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm"
            >
              <Phone className="w-4 h-4 mr-2" />
              Booking Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-secondary-600 hover:text-primary-500 hover:bg-primary-50 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="container-custom mx-auto px-4 py-4">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'text-primary-500 bg-primary-50'
                    : 'text-secondary-600 hover:text-primary-500 hover:bg-primary-50/50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm mt-4"
            >
              <Phone className="w-4 h-4 mr-2" />
              Booking Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
