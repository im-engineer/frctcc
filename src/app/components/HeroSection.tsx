import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100/40 via-orange-50/30 to-yellow-100/40" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300/50 mb-8"
          style={{
            boxShadow: '0 8px 24px rgba(212, 175, 55, 0.2)',
          }}
        >
          <Sparkles className="text-amber-600" size={20} />
          <span className="text-amber-900">Timeless Heritage, Modern Elegance</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-serif mb-6"
          style={{
            background: 'linear-gradient(135deg, #B8860B 0%, #D4AF37 50%, #C9A961 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 4px 20px rgba(212, 175, 55, 0.3)',
          }}
        >
          India's Golden Legacy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-amber-900/70 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Journey through centuries of artistry, craftsmanship, and cultural brilliance.
          Explore exquisite jewelry, intricate textiles, majestic architecture, and timeless art.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 text-white shadow-lg hover:shadow-xl transition-all"
            style={{
              boxShadow: '0 10px 40px rgba(212, 175, 55, 0.4)',
            }}
          >
            Begin Your Journey
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-full border-2 border-amber-400 text-amber-900 hover:bg-amber-50 transition-all"
          >
            Explore Collections
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 relative"
          style={{
            transform: 'perspective(1000px) rotateX(5deg)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-3xl blur-2xl" />
          <div className="relative bg-white/40 backdrop-blur-sm rounded-3xl p-2 border border-amber-200/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { count: '5000+', label: 'Artifacts' },
                { count: '12', label: 'Centuries' },
                { count: '28', label: 'States' },
                { count: '100+', label: 'Art Forms' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-white/60 backdrop-blur-sm"
                  style={{
                    boxShadow: '0 4px 16px rgba(212, 175, 55, 0.1)',
                  }}
                >
                  <div
                    className="text-3xl md:text-4xl font-serif mb-2"
                    style={{
                      background: 'linear-gradient(135deg, #D4AF37 0%, #C9A961 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {stat.count}
                  </div>
                  <div className="text-amber-900/60 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
