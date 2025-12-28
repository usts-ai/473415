import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] rounded-full flex items-center justify-center">
              <span className="text-2xl">🌿</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent">
              Médecines Douces
            </span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <motion.a
              href="#accueil"
              whileHover={{ y: -2 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Accueil
            </motion.a>
            <motion.a
              href="#recherche"
              whileHover={{ y: -2 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Rechercher
            </motion.a>
            <motion.a
              href="#praticiens"
              whileHover={{ y: -2 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Praticiens
            </motion.a>
            <motion.a
              href="#comment-ca-marche"
              whileHover={{ y: -2 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Comment ça marche
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              Connexion
            </motion.button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 space-y-4"
          >
            <a
              href="#accueil"
              className="block text-gray-700 hover:text-[#98FF98] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Accueil
            </a>
            <a
              href="#recherche"
              className="block text-gray-700 hover:text-[#98FF98] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Rechercher
            </a>
            <a
              href="#praticiens"
              className="block text-gray-700 hover:text-[#98FF98] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Praticiens
            </a>
            <a
              href="#comment-ca-marche"
              className="block text-gray-700 hover:text-[#98FF98] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Comment ça marche
            </a>
            <button className="w-full px-6 py-2 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-full font-semibold">
              Connexion
            </button>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;
