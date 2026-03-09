import { motion } from 'framer-motion'
import { FaStar, FaInstagram, FaUserMd, FaShieldAlt } from 'react-icons/fa'

const stats = [
  { icon: FaStar, value: '5.0', label: 'Calificación Google', color: 'text-yellow-400' },
  { icon: FaInstagram, value: '1,667', label: 'Seguidores', color: 'text-secondary' },
  { icon: FaUserMd, value: '221+', label: 'Publicaciones', color: 'text-accent' },
  { icon: FaShieldAlt, value: '100%', label: 'Confianza', color: 'text-primary-light' },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-16 z-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="bg-surface/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 text-center hover:border-primary-light/30 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <s.icon className={`text-2xl sm:text-3xl mx-auto mb-2 ${s.color}`} />
              <p className="font-heading text-2xl sm:text-3xl font-bold">{s.value}</p>
              <p className="text-xs sm:text-sm text-white/60 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
