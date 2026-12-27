import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Instagram, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer id="visit" className="relative py-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-orange-900 to-amber-950" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3
              className="text-3xl font-serif mb-4"
              style={{
                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Heritage India
            </h3>
            <p className="text-amber-100/80 leading-relaxed">
              Celebrating India's magnificent cultural heritage through art, architecture, and craftsmanship.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-amber-200 font-semibold mb-4">Visit Us</h4>
            <div className="space-y-3 text-amber-100/70">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-400 mt-1" />
                <span>National Heritage Museum<br />New Delhi, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-amber-400" />
                <span>+91 11 2345 6789</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-amber-400" />
                <span>info@heritageindia.in</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-amber-200 font-semibold mb-4">Exhibitions</h4>
            <ul className="space-y-2 text-amber-100/70">
              <li className="hover:text-amber-300 transition-colors cursor-pointer">Current Shows</li>
              <li className="hover:text-amber-300 transition-colors cursor-pointer">Upcoming Events</li>
              <li className="hover:text-amber-300 transition-colors cursor-pointer">Virtual Tours</li>
              <li className="hover:text-amber-300 transition-colors cursor-pointer">Educational Programs</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-amber-200 font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: '#' },
                { Icon: Twitter, href: '#' },
                { Icon: Facebook, href: '#' },
              ].map(({ Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center hover:shadow-lg transition-shadow"
                  style={{
                    boxShadow: '0 4px 16px rgba(255, 165, 0, 0.3)',
                  }}
                >
                  <Icon size={20} className="text-white" />
                </motion.a>
              ))}
            </div>
            <div className="mt-6">
              <h5 className="text-amber-200 text-sm mb-3">Newsletter</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-amber-400/30 text-white placeholder:text-amber-300/50 focus:outline-none focus:border-amber-400/60"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white"
                >
                  Join
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pt-8 border-t border-amber-700/30 text-center">
          <p className="text-amber-200/60 text-sm">
            © 2026 Heritage India Exhibition. All rights reserved. Preserving culture, celebrating heritage.
          </p>
        </div>
      </div>
    </footer>
  );
}
