import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Crown, Gem, Award } from 'lucide-react';

export function JewelrySection() {
  const jewelryItems = [
    {
      image: 'https://images.unsplash.com/photo-1758995115857-2de1eb6283d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Royal Necklace',
      description: 'Intricate gold craftsmanship from Rajasthan',
      icon: Crown,
    },
    {
      image: 'https://images.unsplash.com/photo-1758995116383-f51775896add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Golden Bangles',
      description: 'Traditional designs passed through generations',
      icon: Gem,
    },
    {
      image: 'https://images.unsplash.com/photo-1758995115518-26f90aa61b97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      title: 'Temple Jewelry',
      description: 'Sacred ornaments with divine patterns',
      icon: Award,
    },
  ];

  return (
    <section id="jewelry" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-amber-100 to-yellow-100 border border-amber-200/50 mb-4">
            <span className="text-amber-800 text-sm tracking-wider uppercase">Exquisite Ornaments</span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-serif mb-4"
            style={{
              background: 'linear-gradient(135deg, #B8860B 0%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Golden Treasures
          </h2>
          <p className="text-amber-900/60 text-lg max-w-2xl mx-auto">
            Discover the artistry of India's master jewelers, where every piece tells a story of heritage and elegance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {jewelryItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div
                  className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-sm border border-amber-200/50"
                  style={{
                    boxShadow: '0 20px 60px rgba(212, 175, 55, 0.15)',
                    transform: 'perspective(1000px)',
                  }}
                >
                  <div className="relative h-80 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 via-amber-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute bottom-6 left-6 right-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Icon size={32} className="mb-2" />
                      <p className="text-sm">Click to explore details</p>
                    </motion.div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-serif text-amber-900 mb-2">{item.title}</h3>
                    <p className="text-amber-900/60">{item.description}</p>
                  </div>

                  <div
                    className="absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center"
                    style={{
                      boxShadow: '0 8px 20px rgba(212, 175, 55, 0.4)',
                    }}
                  >
                    <Icon size={20} className="text-white" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
