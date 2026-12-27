import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TextileSection() {
  const textiles = [
    {
      image: 'https://images.unsplash.com/photo-1603444541353-e7806f86b8a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Royal Silk Brocade',
      region: 'Varanasi',
      technique: 'Hand-woven with gold threads',
    },
    {
      image: 'https://images.unsplash.com/photo-1764874299178-a56feb233295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Paisley Masterpiece',
      region: 'Kashmir',
      technique: 'Traditional embroidery patterns',
    },
    {
      image: 'https://images.unsplash.com/photo-1610637018413-166d2c5755c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Floral Elegance',
      region: 'Jaipur',
      technique: 'Block printing on pure cotton',
    },
  ];

  return (
    <section id="textiles" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-white to-amber-50/50" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-orange-100 to-amber-100 border border-orange-200/50 mb-4">
            <span className="text-orange-800 text-sm tracking-wider uppercase">Woven Heritage</span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-serif mb-4"
            style={{
              background: 'linear-gradient(135deg, #D2691E 0%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Textile Treasures
          </h2>
          <p className="text-amber-900/60 text-lg max-w-2xl mx-auto">
            Each thread carries centuries of tradition, every pattern tells a cultural story
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {textiles.map((textile, index) => (
            <motion.div
              key={textile.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  transform: 'perspective(1000px) rotateY(0deg)',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.6s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateY(5deg)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg)';
                }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all"
                  style={{ transform: 'translateZ(-50px)' }}
                />

                <div className="relative bg-white/70 backdrop-blur-sm rounded-3xl border border-amber-200/50 overflow-hidden">
                  <div className="h-96 overflow-hidden">
                    <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.4 }}>
                      <ImageWithFallback
                        src={textile.image}
                        alt={textile.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>

                  <div className="p-8 relative">
                    <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent -translate-y-1/2" />

                    <h3 className="text-2xl font-serif text-amber-900 mb-3">{textile.title}</h3>

                    <div className="flex items-center gap-2 text-amber-700/70 mb-2">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                      <span className="text-sm">{textile.region}</span>
                    </div>

                    <p className="text-amber-900/60 italic text-sm">{textile.technique}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
