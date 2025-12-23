'use client'
import { motion } from 'framer-motion'
import { Mountain, Truck, Wrench, Hammer, Zap, Shield, Clock, Award } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: <Mountain className="w-12 h-12" />,
      title: "Stone Crushing Plant",
      description: "Complete stone crushing and bajri production with modern automated systems",
      features: ["High-quality bajri production", "Various stone sizes", "Automated processing", "Quality control"]
    },
    {
      icon: <Truck className="w-12 h-12" />,
      title: "Heavy Transport Services",
      description: "Reliable transportation for construction materials and heavy equipment",
      features: ["20-30 ton capacity trucks", "Timely delivery", "Safe transportation", "All-terrain capability"]
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: "Machinery Rental",
      description: "Rent heavy construction equipment for your projects with operator support",
      features: ["Excavators & loaders", "Experienced operators", "Flexible rental terms", "Maintenance included"]
    },
    {
      icon: <Hammer className="w-12 h-12" />,
      title: "Construction Support",
      description: "Comprehensive construction services and project management solutions",
      features: ["Project planning", "Site preparation", "Material supply", "Quality assurance"]
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Industrial Solutions",
      description: "Custom industrial equipment and power solutions for large-scale projects",
      features: ["Power generators", "Industrial equipment", "Custom solutions", "24/7 support"]
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Maintenance & Support",
      description: "Professional maintenance services for all types of heavy machinery",
      features: ["Preventive maintenance", "Emergency repairs", "Spare parts supply", "Technical support"]
    }
  ]

  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Service",
      description: "Round-the-clock support for emergency requirements"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Assured",
      description: "Certified equipment and materials with quality guarantee"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safety First",
      description: "Strict safety protocols and trained professionals"
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-800 via-slate-900 to-gray-800">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive solutions for stone crushing, construction, and heavy machinery needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-700 to-gray-800 p-8 rounded-xl shadow-2xl border border-gray-600 hover:border-yellow-400 transition-all duration-300 group hover:transform hover:scale-105"
            >
              <div className="text-yellow-400 mb-6 group-hover:text-orange-400 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-gray-400 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700"
        >
          <h3 className="text-3xl font-bold text-center text-white mb-8">Why Choose Us?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-yellow-400 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}