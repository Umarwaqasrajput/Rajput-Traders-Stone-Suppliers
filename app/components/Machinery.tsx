'use client'
import { motion } from 'framer-motion'
import { Truck, Wrench, Mountain, Cog, Hammer, Zap } from 'lucide-react'

export default function Machinery() {
  const machinery = [
    {
      icon: <Truck className="w-12 h-12" />,
      title: "Heavy Trucks & Trailers",
      description: "High-capacity transport vehicles for material delivery and construction site logistics",
      features: ["20-30 Ton Capacity", "All-Terrain Capability", "Reliable Transport"]
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: "Excavators & Loaders",
      description: "Powerful excavation and loading equipment for heavy-duty construction work",
      features: ["Hydraulic Power", "Precision Control", "Heavy Lifting"]
    },
    {
      icon: <Mountain className="w-12 h-12" />,
      title: "Stone Crushing Plant",
      description: "Complete stone crushing and bajri production facility with modern technology",
      features: ["High Output", "Quality Bajri", "Automated Process"]
    },
    {
      icon: <Cog className="w-12 h-12" />,
      title: "Industrial Equipment",
      description: "Specialized machinery for construction and industrial applications",
      features: ["Modern Technology", "Efficient Operation", "Maintenance Support"]
    },
    {
      icon: <Hammer className="w-12 h-12" />,
      title: "Construction Tools",
      description: "Professional-grade tools and equipment for construction projects",
      features: ["Professional Grade", "Durable Build", "Wide Range"]
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Power Equipment",
      description: "Generators and power solutions for construction sites and industrial use",
      features: ["Reliable Power", "Fuel Efficient", "24/7 Operation"]
    }
  ]

  return (
    <section id="machinery" className="py-20 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Our Heavy Machinery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            State-of-the-art equipment for stone crushing, construction, and industrial applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {machinery.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl shadow-2xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 group hover:transform hover:scale-105"
            >
              <div className="text-yellow-400 mb-6 group-hover:text-orange-400 transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {item.description}
              </p>
              <div className="space-y-2">
                {item.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-gray-400 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-4">Need Custom Equipment?</h3>
            <p className="text-gray-300 mb-6">We provide customized machinery solutions for your specific project requirements</p>
            <a href="#contact" className="inline-block bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}