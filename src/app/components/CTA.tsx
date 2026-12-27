import { ArrowRight, Mail, Phone, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function CTA() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl text-white">
                Ready to Transform Your Business?
              </h2>
              
              <p className="text-indigo-100 text-lg">
                Join thousands of satisfied clients who have modernized their operations with our cutting-edge software solutions.
              </p>
            </div>

            <div className="space-y-4">
              {[
                'Free 30-day trial with full features',
                'No credit card required',
                'Cancel anytime, no questions asked',
                'Dedicated onboarding specialist'
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                  <span className="text-white">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -12px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-indigo-600 rounded-xl flex items-center gap-2 shadow-xl"
              >
                Start Free Trial
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white text-white rounded-xl hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                Schedule Demo
              </motion.button>
            </div>
          </motion.div>

          {/* Right Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl"
          >
            <h3 className="text-2xl text-white mb-6">Get in Touch</h3>
            
            <div className="space-y-6">
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 bg-white/10 p-4 rounded-xl border border-white/20 cursor-pointer"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-indigo-100">Email Us</div>
                  <div className="text-white">contact@nexustech.io</div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 bg-white/10 p-4 rounded-xl border border-white/20 cursor-pointer"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-indigo-100">Call Us</div>
                  <div className="text-white">+1 (555) 123-4567</div>
                </div>
              </motion.div>

              <div className="pt-6 border-t border-white/20">
                <p className="text-indigo-100 mb-4">Available 24/7 for support</p>
                <div className="flex gap-4">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                    <motion.div
                      key={`day-${index}`}
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-white cursor-pointer"
                    >
                      {day}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}