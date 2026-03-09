import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaInstagram } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
            Ubicación
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Ven a{' '}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              visitarnos
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Map */}
          <motion.div
            className="rounded-2xl overflow-hidden border border-white/10 min-h-[350px]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.0!2d-79.783!3d8.883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNTInNDguMCJOIDc5wrA0Nic0OC4wIlc!5e0!3m2!1ses!2spa!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 350 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Clínica Dental Cianca"
            />
          </motion.div>

          {/* Contact info */}
          <motion.div
            className="bg-surface/60 border border-white/10 rounded-2xl p-8 sm:p-10 flex flex-col justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h3 className="font-heading text-2xl font-bold mb-8">Información de Contacto</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-secondary text-lg" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Dirección</p>
                  <p className="text-white/60 text-sm">{siteConfig.address}</p>
                  <a
                    href={siteConfig.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent text-sm hover:underline mt-1 inline-block"
                  >
                    Abrir en Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-light/20 flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-primary-light text-lg" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Teléfono</p>
                  <a href={`tel:${siteConfig.phone}`} className="text-white/60 hover:text-white text-sm transition-colors">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <FaWhatsapp className="text-green-500 text-lg" />
                </div>
                <div>
                  <p className="font-semibold mb-1">WhatsApp</p>
                  {siteConfig.whatsapp.map((wa) => (
                    <a
                      key={wa.number}
                      href={wa.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-white/60 hover:text-green-400 text-sm transition-colors"
                    >
                      {wa.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <FaInstagram className="text-secondary text-lg" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Instagram</p>
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-secondary text-sm transition-colors"
                  >
                    {siteConfig.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
