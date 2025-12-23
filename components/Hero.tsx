'use client'
import { motion } from 'framer-motion'
import { Truck, Hammer, Phone, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-orange-900 via-gray-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-4">
              <span className="text-orange-500">WARAICH</span>
              <span className="text-white"> & </span>
              <span className="text-orange-400">RANA</span>
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-300 mb-6">
              BROTHERS
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-orange-400 mx-auto mb-8"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-12"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Stone Crushing Plant & Bajri Supplier
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Professional heavy machinery services, industrial crushing solutions, and premium quality construction materials for all your project needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 mb-16"
          >
            <div className="flex items-center gap-3 bg-orange-600/20 px-6 py-3 rounded-full border border-orange-500/30">
              <Truck className="w-6 h-6 text-orange-400" />
              <span className="text-white font-semibold">Heavy Machinery</span>
            </div>
            <div className="flex items-center gap-3 bg-orange-600/20 px-6 py-3 rounded-full border border-orange-500/30">
              <Hammer className="w-6 h-6 text-orange-400" />
              <span className="text-white font-semibold">Stone Crushing</span>
            </div>
          </motion.div>

          {/* Partners Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-orange-500/20">
              <h4 className="text-2xl font-bold text-orange-400 mb-4">Rana Waqas</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-400" />
                  <span className="text-white">+92 300 1234567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-orange-400" />
                  <span className="text-white">waqas@waraichrana.com</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-orange-500/20">
              <h4 className="text-2xl font-bold text-orange-400 mb-4">Partner</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-400" />
                  <span className="text-white">+92 300 7654321</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-orange-400" />
                  <span className="text-white">info@waraichrana.com</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-orange-400 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-orange-400 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}