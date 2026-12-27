import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Building2, Landmark, Castle } from 'lucide-react';

export function ArchitectureSection() {
  const monuments = [
    {
      image: 'https://images.unsplash.com/photo-1720463903218-73720e80286d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Taj Mahal',
      location: 'Agra, Uttar Pradesh',
      period: 'Mughal Era - 17th Century',
      icon: Crown,
    },
    {
      image: 'https://images.unsplash.com/photo-1776342820281-467772a26bd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Temple Architecture',
      location: 'Rajasthan',
      period: 'Medieval Period',
      icon: Landmark,
    },
    {
      image: 'https://images.unsplash.com/photo-1774724773358-cfcf87a17622?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Palace Complex',
      location: 'Jaipur, Rajasthan',
      period: 'Rajput Dynasty',
      icon: Castle,
    },
    {
      image: 'https://images.unsplash.com/photo-1720463903383-c45df62da719?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Golden Temple',
      location: 'Amritsar, Punjab',
      period: 'Sikh Heritage',
      icon: Building2,
    },
  ];

  return (
    <section id="architecture" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-100/30 via-orange-50/20 to-yellow-100/30" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-amber-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-300/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200/50 mb-4">
            <span className="text-amber-800 text-sm tracking-wider uppercase">Majestic Structures</span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-serif mb-4"
            style={{
              background: 'linear-gradient(135deg, #CD7F32 0%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Architectural Marvels
          </h2>
          <p className="text-amber-900/60 text-lg max-w-2xl mx-auto">
            Monuments that have stood the test of time, showcasing India's architectural brilliance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {monuments.map((monument, index) => {
            const Icon = monument.icon;
            return (
              <motion.div
                key={monument.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div
                  className="relative rounded-3xl overflow-hidden bg-white/60 backdrop-blur-sm border border-amber-200/50"
                  style={{
                    boxShadow: '0 30px 60px rgba(212, 175, 55, 0.2)',
                    transform: 'perspective(1500px)',
                  }}
                >
                  <div className="relative h-80 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <ImageWithFallback
                        src={monument.image}
                        alt={monument.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    <div className="absolute inset-0 bg-gradient-to-t from-amber-950/90 via-amber-950/30 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center backdrop-blur-sm"
                        style={{
                          boxShadow: '0 8px 24px rgba(212, 175, 55, 0.5)',
                        }}
                      >
                        <Icon size={24} className="text-white" />
                      </motion.div>

                      <div className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm">
                        {monument.period}
                      </div>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="text-3xl font-serif mb-2">{monument.title}</h3>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <p className="text-amber-100">{monument.location}</p>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    initial={{ height: 0 }}
                    whileHover={{ height: 'auto' }}
                    className="overflow-hidden bg-gradient-to-b from-white/80 to-white/60 backdrop-blur-sm"
                  >
                    <div className="p-6 border-t border-amber-200/50">
                      <p className="text-amber-900/70 text-sm leading-relaxed">
                        This magnificent structure represents the pinnacle of {monument.period.toLowerCase()} architectural achievement, featuring intricate details and timeless design.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Crown({ size, className }: { size: number; className: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2L15 8.5L22 9L17 14L18.5 21L12 17L5.5 21L7 14L2 9L9 8.5L12 2Z" fill="currentColor" />
    </svg>
  );
}
