'use client'
import { motion } from 'framer-motion'
import { Package, Truck, Settings, Mountain } from 'lucide-react'

export default function Products() {
  const machineryProducts = [
    {
      name: "Stone Crusher Machine",
      image: "/c.jpeg",
      description: "Heavy duty stone crushing equipment for all types of stones"
    },
    {
      name: "Excavator",
      image: "/ee.jpeg", 
      description: "Heavy excavation machinery for construction projects"
    },
    {
      name: "Loader Machine",
      image: "/l.jpeg",
      description: "Material loading and transportation equipment"
    },
    {
      name: "Dumper Truck",
      image: "/d.jpeg",
      description: "Heavy duty trucks for material transportation"
    }
  ]

  const materialProducts = [
    {
      name: "Crushed Stone",
      image: "/cc.jpeg",
      description: "Premium quality crushed stone for construction"
    },
    {
      name: "Limestone Chips",
      image: "/ll.jpeg",
      description: "High grade limestone chips for various applications"
    },
    {
      name: "Stone Dust",
      image: "/dd.jpeg",
      description: "Fine stone dust for concrete and construction work"
    },
    {
      name: "Bajri Aggregate",
      image: "/ba.jpeg",
      description: "Quality bajri aggregate for concrete mixing"
    },
    {
      name: "Sand",
      image: "/s.jpeg",
      description: "Clean construction sand for building projects"
    },
    {
      name: "Gravel",
      image: "/g.jpeg",
      description: "Various sizes of gravel for construction needs"
    }
  ]

  return (
    <section id="products" className="py-20 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Our Products
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Quality machinery and construction materials for all your project needs
          </p>
        </motion.div>

        {/* Heavy Machinery Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center mb-12">
            <Settings className="w-8 h-8 text-yellow-400 mr-3" />
            <h3 className="text-3xl font-bold text-white">Heavy Machinery</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {machineryProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 transform hover:scale-105"
              >
                <div className="h-48 bg-gray-700 flex items-center justify-center overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMzc0MTUxIi8+CjxwYXRoIGQ9Ik0xMDAgNTBMMTUwIDEwMEgxMDBWMTUwSDUwVjEwMEgxMDBWNTBaIiBmaWxsPSIjNkI3Mjg0Ii8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTcwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUI5QkEzIiBmb250LXNpemU9IjEyIj5NYWNoaW5lcnk8L3RleHQ+Cjwvc3ZnPg=='
                    }}
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">{product.name}</h4>
                  <p className="text-gray-300 text-sm">{product.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Construction Materials Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center mb-12">
            <Mountain className="w-8 h-8 text-yellow-400 mr-3" />
            <h3 className="text-3xl font-bold text-white">Construction Materials</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {materialProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 transform hover:scale-105"
              >
                <div className="h-48 bg-gray-700 flex items-center justify-center overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMzc0MTUxIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiM2QjcyODQiLz4KPHR5cGUgeD0iMTAwIiB5PSIxNzAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5QjlCQTMiIGZvbnQtc2l6ZT0iMTIiPk1hdGVyaWFsPC90ZXh0Pgo8L3N2Zz4='
                    }}
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">{product.name}</h4>
                  <p className="text-gray-300 text-sm">{product.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-black mb-4">Need Custom Solutions?</h3>
            <p className="text-black mb-6">Contact us for customized machinery rental and material supply solutions</p>
            <a 
              href="#contact" 
              className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
            >
              Get Quote Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}