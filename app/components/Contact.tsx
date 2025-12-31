'use client'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, User, MessageCircle } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get in touch with our team for all your stone crushing and heavy machinery needs
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-blue-800 to-purple-900 p-8 rounded-xl shadow-2xl border border-blue-600">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <User className="w-6 h-6 text-yellow-400 mr-3" />
                Contact Information
              </h3>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-lg border-l-4 border-yellow-400">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="w-40 h-40 bg-gray-600 rounded-full flex items-center justify-center border-3 border-yellow-400 overflow-hidden">
                      <img src="/rana-waqas.jpeg" alt="Rana Waqas" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-semibold text-yellow-400">Rana Waqas</h4>
                      <p className="text-lg text-gray-200 font-medium">Owner & Managing Director</p>
                      <p className="text-sm text-gray-300 mt-1">Stone Crushing & Heavy Machinery Expert</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">0300 6030119</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-blue-400" />
                      <span className="text-gray-300">waqasrajput119@gmail.com</span>
                    </div>
                    <div className="flex space-x-3 mt-4">
                      <a href="https://wa.me/923006030119" target="_blank" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-300">
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl shadow-2xl border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Business Information</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-red-400 mt-1" />
                  <div>
                    <p className="text-gray-300">Stone Crushing Plant Location</p>
                    <p className="text-gray-400 text-sm">Sargodha Pull 111, Punjab, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-blue-400 mt-1" />
                  <div>
                    <p className="text-gray-300">Business Hours</p>
                    <p className="text-gray-400 text-sm">24/7 Emergency Services Available</p>
                    <p className="text-gray-400 text-sm">Mon-Sat: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl shadow-2xl border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const message = `*New Inquiry*%0A%0A*Name:* ${formData.get('name')}%0A*Phone:* ${formData.get('phone')}%0A*Email:* ${formData.get('email')}%0A*Service:* ${formData.get('service')}%0A*Message:* ${formData.get('message')}`;
                window.open(`https://api.whatsapp.com/send?phone=923006030119&text=${message}`, '_blank');
              }} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 mb-2">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-yellow-400 focus:outline-none transition-colors"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-yellow-400 focus:outline-none transition-colors"
                      placeholder="Your Phone"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-yellow-400 focus:outline-none transition-colors"
                    placeholder="Your Email"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Service Required</label>
                  <select name="service" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-yellow-400 focus:outline-none transition-colors">
                    <option>Stone Crushing</option>
                    <option>Bajri Supply</option>
                    <option>Heavy Machinery Rental</option>
                    <option>Transport Services</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Message</label>
                  <textarea 
                    rows={4}
                    name="message"
                    required
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-yellow-400 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project requirements..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-green-500 hover:bg-green-600 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send WhatsApp Message</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}