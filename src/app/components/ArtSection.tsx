import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Palette, Brush, Frame } from 'lucide-react';

export function ArtSection() {
  const artworks = [
    {
      image: 'https://images.unsplash.com/photo-1661708733650-58062da7eecf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Mughal Miniature',
      style: 'Traditional Court Painting',
      artist: 'Royal Atelier',
    },
    {
      image: 'https://images.unsplash.com/photo-1661708736480-73f348bcb2f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Rajasthani Folk Art',
      style: 'Vibrant Cultural Expression',
      artist: 'Heritage Collective',
    },
    {
      image: 'https://images.unsplash.com/photo-1661708729825-399b166a1491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Classical Dance',
      style: 'Bharatanatyam Depiction',
      artist: 'Master Painter',
    },
  ];

  return (
    <section id="art" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/40 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-amber-100 to-yellow-100 border border-amber-200/50 mb-4">
            <Palette size={18} className="text-amber-700" />
            <span className="text-amber-800 text-sm tracking-wider uppercase">Timeless Artistry</span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-serif mb-4"
            style={{
              background: 'linear-gradient(135deg, #B8860B 0%, #DAA520 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Classical Art Forms
          </h2>
          <p className="text-amber-900/60 text-lg max-w-2xl mx-auto">
            From ancient cave paintings to royal court art, explore India's rich artistic legacy
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {artworks.map((art, index) => (
            <motion.div
              key={art.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -15 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <div
                  className="absolute -inset-4 bg-gradient-to-br from-amber-300/30 to-orange-400/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"
                  style={{
                    transform: 'perspective(1000px) rotateX(25deg)',
                  }}
                />

                <div
                  className="relative bg-white/70 backdrop-blur-sm rounded-3xl border border-amber-200/50 overflow-hidden"
                  style={{
                    boxShadow: '0 25px 50px rgba(212, 175, 55, 0.25)',
                  }}
                >
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.5 }}
                    >
                      <ImageWithFallback
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    <div className="absolute inset-0 bg-gradient-to-t from-amber-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute bottom-0 left-0 right-0 p-6 text-white"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Frame size={20} />
                        <span className="text-sm opacity-90">View Details</span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="p-6 bg-gradient-to-b from-white/80 to-amber-50/50">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500">
                        <Brush size={16} className="text-white" />
                      </div>
                      <span className="text-amber-700/70 text-sm">{art.artist}</span>
                    </div>

                    <h3 className="text-2xl font-serif text-amber-900 mb-2">{art.title}</h3>
                    <p className="text-amber-900/60 text-sm italic">{art.style}</p>

                    <div className="mt-4 pt-4 border-t border-amber-200/50">
                      <motion.button
                        whileHover={{ x: 5 }}
                        className="text-amber-700 text-sm flex items-center gap-2 group"
                      >
                        Explore this piece
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 text-white text-lg shadow-xl hover:shadow-2xl transition-all"
            style={{
              boxShadow: '0 15px 40px rgba(212, 175, 55, 0.4)',
            }}
          >
            View Complete Collection
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
