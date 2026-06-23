import React from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaMapMarkerAlt, FaClock, FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const Footer = () => {
  const footerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "backOut"
      }
    }
  };

  const pulseVariants = {
    initial: { scale: 1 },
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <footer className="bg-gradient-to-b from-eyeTeal-950 to-slate-950 text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-eyeGold-400/20">
      {/* Decorative Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full bg-eyeGold-500 filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-eyeTeal-600 filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={footerVariants}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Logo & Description */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div 
              whileHover={{ scale: 1.03 }}
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => window.location.href = '/'}
            >
              <div className="p-2 bg-white rounded-full border border-eyeGold-300">
                <img 
                  src="/images/eye_clinic_logo.png" 
                  alt="Dr. Anitha Logo" 
                  className="w-10 h-10 object-contain rounded-full" 
                />
              </div>
              <span className="font-extrabold text-lg tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-eyeGold-300">
                DR. ANITHA'S EYE CLINIC
              </span>
            </motion.div>
            <p className="text-gray-300 leading-relaxed text-sm">
              Providing exceptional eye care using advanced precision technology. Dedicated to diagnosing, protecting, and enhancing your vision for a brighter tomorrow.
            </p>
            <div className="flex space-x-4 pt-2">
              {[
                { icon: FaFacebook, color: '#3b5998' },
                { icon: FaInstagram, color: '#e1306c' }, 
                { icon: FaTwitter, color: '#1da1f2' },
                { icon: FaLinkedin, color: '#0077b5' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  variants={pulseVariants}
                  initial="initial"
                  whileHover="pulse"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all border border-white/20"
                  style={{ backgroundColor: social.color }}
                >
                  <social.icon className="text-lg text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white border-l-4 border-eyeGold-500 pl-3 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Services', href: '#treatment' },
                { name: 'About Us', href: '#about' },
                { name: 'Gallery', href: '#gallery' }
              ].map((item, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a href={item.href} className="text-gray-300 hover:text-eyeGold-300 flex items-center group text-sm">
                    <span className="w-2 h-2 bg-eyeGold-500 rounded-full mr-3 transform group-hover:scale-125 transition-transform"></span>
                    <span className="group-hover:text-eyeGold-300 transition-colors font-medium">{item.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white border-l-4 border-eyeGold-500 pl-3 uppercase tracking-wider">Treatments</h4>
            <ul className="space-y-3">
              {[
                { name: 'Cataract Surgery', href: '/treatment/0' },
                { name: 'Pterygium Surgery', href: '/treatment/1' },
                { name: 'LASIK & SMILE PRO', href: '/treatment/2' },
                { name: 'Comprehensive Eye Exam', href: '/treatment/3' },
                { name: 'Digital Eye Strain', href: '/treatment/4' }
              ].map((item, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a href={item.href} className="text-gray-300 hover:text-eyeGold-300 flex items-center group text-sm">
                    <span className="w-2 h-2 bg-eyeTeal-400 rounded-full mr-3 transform group-hover:scale-125 transition-transform"></span>
                    <span className="group-hover:text-eyeGold-300 transition-colors font-medium">{item.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Details */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white border-l-4 border-eyeGold-500 pl-3 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-start group text-sm cursor-pointer"
                onClick={() => window.open("https://maps.app.goo.gl/AuegnSWRQjwLoCeo6", "_blank")}
              >
                <div className="p-2 bg-eyeGold-500 rounded-lg mr-3 group-hover:rotate-12 transition-transform">
                  <FaMapMarkerAlt className="text-white text-sm" />
                </div>
                <span className="text-gray-300 group-hover:text-white mt-1">
                  Opposite to State Bank of India, Attur, Salem District, Tamil Nadu
                </span>
              </motion.li>
              
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-center group text-sm cursor-pointer"
                onClick={() => window.location.href = "tel:+918608463206"}
              >
                <div className="p-2 bg-eyeGold-500 rounded-lg mr-3 group-hover:rotate-12 transition-transform">
                  <FaPhone className="text-white text-sm" />
                </div>
                <span className="text-gray-300 group-hover:text-white font-semibold">86084 63206</span>
              </motion.li>
              
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-center group text-sm"
              >
                <div className="p-2 bg-eyeGold-500 rounded-lg mr-3 group-hover:rotate-12 transition-transform">
                  <MdEmail className="text-white text-sm" />
                </div>
                <span className="text-gray-300 group-hover:text-white font-medium">contact@anithaeyeclinic.com</span>
              </motion.li>
              
              <motion.li 
                whileHover={{ x: 5 }}
                className="flex items-center group text-sm"
              >
                <div className="p-2 bg-eyeGold-500 rounded-lg mr-3 group-hover:rotate-12 transition-transform">
                  <FaClock className="text-white text-sm" />
                </div>
                <span className="text-gray-300 group-hover:text-white font-medium">Daily: 9:30 AM - 9:30 PM</span>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Footer Bottom copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-eyeTeal-900 pt-8 text-center"
        >
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Dr. Anitha's Eye Clinic. All Rights Reserved. Clear Vision. Compassionate Care.
          </p>
        </motion.div>

        {/* Floating WhatsApp Widget */}
        <motion.a
          href="https://wa.me/918608463206"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <div className="relative">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-green-500 rounded-full"
            />
            <div className="relative bg-green-500 text-white p-3.5 rounded-full shadow-xl flex items-center justify-center border border-white/20">
              <FaWhatsapp className="text-2xl" />
              <span className="absolute -right-1 -top-1 bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border border-white">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative">1</span>
              </span>
            </div>
          </div>
        </motion.a>
      </div>
    </footer>
  );
};

export default Footer;