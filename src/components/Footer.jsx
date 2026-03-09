import { FaInstagram, FaWhatsapp, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-heading text-xl font-bold bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent mb-3">
              Clínica Dental Cianca
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Tu sonrisa en las mejores manos. Atención dental de calidad en La Chorrera, Panamá.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-white/80">Enlaces</h4>
            <ul className="space-y-2">
              {['Inicio', 'Nosotros', 'Servicios', 'Resultados', 'Reseñas', 'Contacto'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-white/50 hover:text-white text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-white/80">Servicios</h4>
            <ul className="space-y-2">
              {siteConfig.services.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <span className="text-white/50 text-sm">{s.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-white/80">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
                >
                  <FaPhone className="text-xs" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              {siteConfig.whatsapp.map((wa) => (
                <li key={wa.number}>
                  <a
                    href={wa.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white/50 hover:text-green-400 text-sm transition-colors"
                  >
                    <FaWhatsapp className="text-sm" />
                    {wa.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/50 hover:text-secondary text-sm transition-colors"
                >
                  <FaInstagram className="text-sm" />
                  {siteConfig.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/50 text-sm">
                <FaMapMarkerAlt className="text-xs mt-1 flex-shrink-0" />
                {siteConfig.address}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Clínica Dental Cianca. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-light hover:text-white transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
