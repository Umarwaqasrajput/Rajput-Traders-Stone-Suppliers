'use client'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white shadow-2xl sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center font-bold text-xl text-white shadow-lg">
              RT
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Rajput Traders Stone Suppliers
              </h1>
              <p className="text-sm text-gray-300">Stone Crushing Plant & Construction</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex">
            <ul className="flex space-x-8">
              <li><a href="#home" className="hover:text-yellow-400 transition-colors duration-300 font-medium">Home</a></li>
              <li><a href="#about" className="hover:text-yellow-400 transition-colors duration-300 font-medium">About</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition-colors duration-300 font-medium">Services</a></li>
              <li><a href="#products" className="hover:text-yellow-400 transition-colors duration-300 font-medium">Products</a></li>
              <li><a href="#machinery" className="hover:text-yellow-400 transition-colors duration-300 font-medium">Machinery</a></li>
              <li><a href="#contact" className="hover:text-yellow-400 transition-colors duration-300 font-medium">Contact</a></li>
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 pb-4">
            <ul className="space-y-4 text-center">
              <li><a href="#home" className="block hover:text-yellow-400 transition-colors duration-300">Home</a></li>
              <li><a href="#about" className="block hover:text-yellow-400 transition-colors duration-300">About</a></li>
              <li><a href="#services" className="block hover:text-yellow-400 transition-colors duration-300">Services</a></li>
              <li><a href="#products" className="block hover:text-yellow-400 transition-colors duration-300">Products</a></li>
              <li><a href="#machinery" className="block hover:text-yellow-400 transition-colors duration-300">Machinery</a></li>
              <li><a href="#contact" className="block hover:text-yellow-400 transition-colors duration-300">Contact</a></li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}