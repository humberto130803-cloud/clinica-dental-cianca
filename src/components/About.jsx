import { motion } from 'framer-motion'
import { FaHeart, FaGlobeAmericas, FaTooth } from 'react-icons/fa'

const highlights = [
  {
    icon: FaHeart,
    title: 'Atención con Cariño',
    text: 'Trabajamos con dedicación para que cada paciente se sienta como en familia.',
  },
  {
    icon: FaGlobeAmericas,
    title: 'Pacientes Internacionales',
    text: 'Recibimos pacientes del extranjero que confían en nuestro trabajo.',
  },
  {
    icon: FaTooth,
    title: 'Especialistas en Carillas',
    text: 'Expertos en carillas de resina, porcelana y disilicato de litio.',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-surface/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200"
                alt="Consultorio dental moderno"
                className="w-full h-[400px] lg:h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent" />
            </div>
            {/* Floating card */}
            <motion.div
              className="absolute -bottom-6 -right-4 sm:right-4 bg-surface border border-white/10 rounded-2xl p-4 shadow-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="font-heading text-3xl font-bold text-secondary">5.0 ★</p>
              <p className="text-sm text-white/60">Calificación perfecta</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <div>
            <motion.span
              className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Sobre Nosotros
            </motion.span>
            <motion.h2
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Más que una clínica,{' '}
              <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                una familia
              </span>
            </motion.h2>
            <motion.p
              className="text-white/70 text-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              En Clínica Dental Cianca, el Dr. Tomás Cianca Batista y su equipo se dedican a
              transformar sonrisas con profesionalismo y calidez humana. Ubicados en La Chorrera,
              atendemos a familias locales y pacientes que viajan desde el extranjero para
              confiar en nuestro trabajo.
            </motion.p>

            <div className="space-y-5">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  className="flex gap-4 items-start"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                    <h.icon className="text-xl text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg">{h.title}</h3>
                    <p className="text-white/60 text-sm mt-1">{h.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
