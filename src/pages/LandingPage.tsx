import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, FileText, Share2 } from 'lucide-react';
import {Feature, Testimonial } from '../constant/testimonial';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};


export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-dark-sidebar/95 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-dark-sidebar font-bold">L</div>
              <span className="text-white text-xl font-bold">ClientConnect</span>
            </div>
            <div className="hidden md:flex space-x-8 text-gray-300 text-sm font-medium">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
              <a href="#blog" className="hover:text-white transition-colors">Blog</a>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/login')} className="text-gray-300 hover:text-white font-medium px-3 py-2">Log In</button>
              <button onClick={() => navigate('/login')} className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-md font-medium transition-all shadow-lg shadow-primary/20">Sign Up</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-dark-sidebar overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              Effortless Client & <br />
              <span className="text-gray-200">Project Management.</span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Streamline your entire workflow, from project proposals to final payment, all in one intuitive platform designed for freelancers and clients.
            </p>
            <button 
              onClick={() => navigate('/login')}
              className="bg-primary hover:bg-primary-hover text-white text-lg px-8 py-4 rounded-lg font-semibold transition-all shadow-lg shadow-primary/30"
            >
              Get Started for Free
            </button>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0, scale: 0.9, x: 50 }}
             animate={{ opacity: 1, scale: 1, x: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="lg:w-1/2 flex justify-center lg:justify-end"
          >
            {/* Abstract 3D Logo Graphic Representation */}
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
               <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
                 <defs>
                   <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                     <stop offset="0%" style={{stopColor: '#10b981', stopOpacity: 1}} />
                     <stop offset="100%" style={{stopColor: '#3b82f6', stopOpacity: 1}} />
                   </linearGradient>
                 </defs>
                 <path d="M50 50 L150 50 L150 90 L90 90 L90 110 L150 110 L150 150 L50 150 L50 50 Z" fill="none" stroke="url(#grad1)" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
                 <path d="M70 70 L130 70 L130 130 L70 130 Z" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
               </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Everything you need, all in one place</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">ClientConnect provides the tools to manage your projects efficiently, so you can focus on what you do best.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Feature.map((feature, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3}}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }
                }}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-dark-sidebar rounded-full flex items-center justify-center text-primary mb-6 mx-auto">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Loved by freelancers and clients</h2>
            <p className="text-lg text-gray-600">Don't just take our word for it. Here's what our users are saying about ClientConnect.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Testimonial.map((t, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: i * 0.1 } }
                }}
                className={`p-8 rounded-xl border ${t.highlight ? 'border-primary bg-primary/5 relative' : 'border-gray-100 bg-gray-50'}`}
              >
                <p className={`text-lg mb-6 leading-relaxed ${t.highlight ? 'text-gray-800' : 'text-gray-600'}`}>"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-sidebar text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to simplify your workflow?</h2>
            <p className="text-lg text-gray-400 mb-8">Join ClientConnect today and take control of your projects. It's free to get started.</p>
            <button 
              onClick={() => navigate('/login')}
              className="bg-primary hover:bg-primary-hover text-white text-lg px-8 py-3 rounded-lg font-semibold transition-all shadow-lg shadow-primary/20"
            >
              Sign Up Now
            </button>
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-dark-sidebar rounded flex items-center justify-center text-white text-xs font-bold">L</div>
            <span className="text-gray-900 font-bold">ClientConnect</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900">About Us</a>
            <a href="#" className="hover:text-gray-900">Contact</a>
            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900">Terms of Service</a>
          </div>
          <p className="text-sm text-gray-400">© 2024 ClientConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;