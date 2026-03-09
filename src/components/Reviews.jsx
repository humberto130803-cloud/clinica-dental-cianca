import { motion } from 'framer-motion'
import { FaStar, FaGoogle, FaQuoteLeft } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Reviews() {
  return (
    <section id="resenas" className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?w=1200)',
        }}
      />
      <div className="absolute inset-0 bg-primary-dark/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-yellow-400/20 text-yellow-400 text-sm font-medium mb-4">
            <FaGoogle className="inline mr-1" />
            Reseñas de Google
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Nuestros pacientes{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-secondary bg-clip-text text-transparent">
              nos recomiendan
            </span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-xl" />
              ))}
            </div>
            <span className="font-heading text-2xl font-bold">5.0</span>
            <span className="text-white/50">/ 5</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              className="bg-surface/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-yellow-400/20 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <FaQuoteLeft className="text-secondary/30 text-2xl mb-4" />
              <p className="text-white/80 text-base leading-relaxed mb-6 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center font-heading font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{review.name}</p>
                  <div className="flex gap-0.5">
                    {[...Array(review.stars)].map((_, j) => (
                      <FaStar key={j} className="text-yellow-400 text-xs" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
