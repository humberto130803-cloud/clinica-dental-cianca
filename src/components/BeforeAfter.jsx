import { motion } from 'framer-motion'

const cases = [
  {
    title: 'Carillas de Disilicato de Litio + Gingivoplastía',
    description: 'Transformación completa con carillas de disilicato de litio y corrección de encías para una sonrisa armónica.',
  },
  {
    title: 'Reemplazo de Puente — Zirconio',
    description: 'Reemplazo de puente deteriorado de acrílico por puente fijo de zirconio de alta resistencia.',
  },
]

export default function BeforeAfter() {
  return (
    <section id="resultados" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary-light/20 text-primary-light text-sm font-medium mb-4">
            Casos Reales
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Resultados que{' '}
            <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">
              hablan por sí solos
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Casos reales realizados por el Dr. Tomás Cianca Batista en nuestra clínica.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              className="group relative bg-surface/60 border border-white/10 rounded-2xl overflow-hidden hover:border-primary-light/30 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {/* Visual representation */}
              <div className="relative h-56 sm:h-64 bg-gradient-to-br from-surface-light to-surface flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-accent/5" />
                <div className="relative z-10 flex items-center gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center">
                      <span className="text-white/40 text-xs font-medium">Antes</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-[2px] bg-gradient-to-r from-secondary to-accent" />
                    <span className="text-[10px] text-white/40 mt-1">→</span>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 border-2 border-secondary/40 flex items-center justify-center">
                      <span className="text-secondary text-xs font-medium">Después</span>
                    </div>
                  </div>
                </div>
                {/* Decorative sparkles */}
                <motion.div
                  className="absolute top-4 right-8 text-secondary/30 text-2xl"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  ✦
                </motion.div>
                <motion.div
                  className="absolute bottom-6 left-10 text-accent/30 text-lg"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                >
                  ✦
                </motion.div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold mb-2">{c.title}</h3>
                <p className="text-white/50 text-sm">{c.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-white/40 text-sm mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Contáctanos por WhatsApp para ver más casos y fotos de resultados reales.
        </motion.p>
      </div>
    </section>
  )
}
