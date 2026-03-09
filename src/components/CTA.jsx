import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary/90 to-secondary/80" />

      {/* Animated accents */}
      <motion.div
        className="absolute top-10 right-20 w-40 h-40 bg-white/5 rounded-full blur-2xl"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 left-20 w-60 h-60 bg-accent/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          ¿Listo para transformar tu sonrisa?
        </motion.h2>
        <motion.p
          className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Agenda tu cita hoy y da el primer paso hacia la sonrisa que siempre soñaste.
          Estamos aquí para ti.
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a
            href={siteConfig.whatsappPrimary}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-green-500 hover:bg-green-400 rounded-full px-8 py-4 text-lg font-bold shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all hover:scale-105"
          >
            <FaWhatsapp className="text-2xl group-hover:rotate-12 transition-transform" />
            Escribir por WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full px-8 py-4 text-lg font-semibold border border-white/20 transition-all"
          >
            <FaPhone />
            Llamar Ahora
          </a>
        </motion.div>
      </div>
    </section>
  )
}
