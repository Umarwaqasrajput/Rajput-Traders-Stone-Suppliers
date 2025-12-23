'use client'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Mountain, Truck, Settings } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
       <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Mountain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Rajput Traders Stone Suppliers
                </h3>
                <p className="text-gray-400 text-sm">Stone Crushing Plant & Construction</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Leading provider of stone crushing services, bajri supply, and heavy machinery solutions. 
              Committed to quality construction materials and reliable industrial equipment.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-gray-400">
                <Truck className="w-5 h-5 text-yellow-400" />
                <span className="text-sm">Heavy Transport</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Settings className="w-5 h-5 text-orange-400" />
                <span className="text-sm">Industrial Equipment</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">Services</a></li>
              <li><a href="#machinery" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">Machinery</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-gray-400 text-sm">0300 6030119</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-gray-400 text-sm">waqasrajput119@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-red-400 mt-1" />
                <span className="text-gray-400 text-sm">Sargodha Pull 111, Punjab, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Rajput Traders Stone Suppliers. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <span>Stone Crushing Plant</span>
              <span>•</span>
              <span>Bajri Supplier</span>
              <span>•</span>
              <span>Heavy Machinery</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}