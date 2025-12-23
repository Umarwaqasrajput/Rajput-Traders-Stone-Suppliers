'use client'
import { motion } from 'framer-motion'
import { Users, Award, Truck, Mountain, Target, CheckCircle } from 'lucide-react'

export default function About() {
  const stats = [
    { number: "15+", label: "Years Experience", icon: <Award className="w-8 h-8" /> },
    { number: "500+", label: "Projects Completed", icon: <CheckCircle className="w-8 h-8" /> },
    { number: "50+", label: "Heavy Machinery", icon: <Truck className="w-8 h-8" /> },
    { number: "24/7", label: "Support Available", icon: <Target className="w-8 h-8" /> }
  ]

  const values = [
    {
      icon: <Mountain className="w-12 h-12" />,
      title: "Quality Materials",
      description: "We provide only the highest quality bajri and construction materials, ensuring durability and reliability for all projects."
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Expert Team",
      description: "Our experienced team of professionals brings decades of expertise in stone crushing and heavy machinery operations."
    },
    {
      icon: <Truck className="w-12 h-12" />,
      title: "Modern Equipment",
      description: "State-of-the-art machinery and equipment ensure efficient operations and superior results for every project."
    }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-800 via-gray-900 to-slate-800">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            About Rajput Traders Stone Suppliers
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Leading stone crushing plant and heavy machinery specialists in Pakistan
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-6">Our Story</h3>
            <p className="text-gray-300 leading-relaxed">
              Rajput Traders Stone Suppliers has been a cornerstone in Pakistan's construction industry for over 15 years. 
              Founded on the principles of quality, reliability, and innovation, we have grown from a small local 
              operation to one of the region's most trusted stone crushing and heavy machinery providers.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Our state-of-the-art stone crushing plant produces high-quality bajri and construction materials 
              that meet international standards. We take pride in our modern equipment, experienced team, and 
              commitment to environmental sustainability.
            </p>
            <p className="text-gray-300 leading-relaxed">
              From small residential projects to large industrial developments, we have the expertise and 
              equipment to handle projects of any scale with precision and efficiency.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl shadow-2xl border border-gray-700"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Why Choose Us</h3>
            <div className="space-y-4">
              {[
                "15+ Years of Industry Experience",
                "Modern Stone Crushing Plant",
                "High-Quality Bajri Production",
                "Heavy Machinery Fleet",
                "Experienced Professional Team",
                "24/7 Emergency Services",
                "Competitive Pricing",
                "Timely Project Delivery",
                "Quality Assurance Guarantee",
                "Environmental Compliance"
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
              <div className="text-yellow-400 mb-4 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center text-white mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300"
              >
                <div className="text-yellow-400 mb-6 flex justify-center">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{value.title}</h4>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}