import { motion } from 'framer-motion'
import { FaWhatsapp, FaTag } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Accent blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
            <FaTag className="inline mr-1" />
            Precios Especiales
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Precios{' '}
            <span className="bg-gradient-to-r from-secondary to-secondary-light bg-clip-text text-transparent">
              accesibles
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Transformá tu sonrisa sin romper el bolsillo. Consulta por promociones vigentes.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {siteConfig.promos.map((promo, i) => (
            <motion.div
              key={promo.title}
              className={`relative rounded-2xl border overflow-hidden ${
                i === 1
                  ? 'border-secondary/50 bg-gradient-to-b from-secondary/10 to-surface shadow-lg shadow-secondary/10'
                  : 'border-white/10 bg-surface/60'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {i === 1 && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-accent" />
              )}
              <div className="p-6 sm:p-8 text-center">
                <h3 className="font-heading text-lg font-bold mb-4">{promo.title}</h3>
                <p className="font-heading text-4xl sm:text-5xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent mb-3">
                  {promo.price}
                </p>
                <p className="text-white/50 text-sm mb-6">{promo.description}</p>
                <a
                  href={siteConfig.whatsappPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 rounded-full px-6 py-3 text-sm font-semibold hover:shadow-lg hover:shadow-green-500/30 transition-all hover:scale-105"
                >
                  <FaWhatsapp className="text-lg" />
                  Consultar
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
