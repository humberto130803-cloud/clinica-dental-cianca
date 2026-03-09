import { motion } from 'framer-motion'
import { FaTooth, FaCrown, FaSprayCan, FaTeethOpen, FaStethoscope } from 'react-icons/fa'
import { FaWandMagicSparkles } from 'react-icons/fa6'
import siteConfig from '../siteConfig'

const iconMap = {
  tooth: FaTooth,
  sparkle: FaWandMagicSparkles,
  clean: FaSprayCan,
  bridge: FaCrown,
  gum: FaTeethOpen,
  general: FaStethoscope,
}

const bgImages = [
  'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200',
  'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800',
  'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800',
  'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800',
  'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800',
  'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800',
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
            Nuestros Servicios
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Soluciones para tu{' '}
            <span className="bg-gradient-to-r from-accent to-primary-light bg-clip-text text-transparent">
              sonrisa perfecta
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Ofrecemos una gama completa de servicios dentales con la más alta calidad y precios accesibles.
          </p>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaTooth
            const isLarge = i === 0 || i === 3
            return (
              <motion.div
                key={service.title}
                className={`group relative rounded-2xl overflow-hidden ${
                  isLarge ? 'sm:col-span-2 lg:col-span-1 lg:row-span-1' : ''
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Card bg image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${bgImages[i % bgImages.length]})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/80 to-primary-dark/40 group-hover:from-primary-dark/95 transition-all duration-300" />

                <div className="relative z-10 p-6 sm:p-8 min-h-[240px] flex flex-col justify-end">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                    <Icon className="text-2xl text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
