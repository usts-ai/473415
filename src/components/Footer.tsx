import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: '📘', name: 'Facebook', href: '#' },
    { icon: '📷', name: 'Instagram', href: '#' },
    { icon: '🐦', name: 'Twitter', href: '#' },
    { icon: '💼', name: 'LinkedIn', href: '#' },
  ];

  const footerLinks = {
    Plateforme: [
      { label: 'À propos', href: '#' },
      { label: 'Comment ça marche', href: '#comment-ca-marche' },
      { label: 'Tarifs', href: '#' },
      { label: 'FAQ', href: '#' },
    ],
    Praticiens: [
      { label: 'Devenir praticien', href: '#' },
      { label: 'Espace praticien', href: '#' },
      { label: 'Ressources', href: '#' },
    ],
    Légal: [
      { label: 'Mentions légales', href: '#' },
      { label: 'CGU', href: '#' },
      { label: 'RGPD', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  };

  return (
    <footer className="bg-gradient-to-br from-[#F5F5F5] to-[#E6E6FA] mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] rounded-full flex items-center justify-center">
                <span className="text-2xl">🌿</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] bg-clip-text text-transparent">
                Médecines Douces
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              Connectez-vous avec les meilleurs praticiens de médecines douces et alternatives pour votre bien-être.
            </p>
          </motion.div>

          {Object.entries(footerLinks).map(([title, links], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="font-semibold text-gray-800 mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5, color: '#98FF98' }}
                      className="text-gray-600 hover:text-[#98FF98] transition-colors text-sm block"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-gray-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © 2024 Médecines Douces. Tous droits réservés.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow text-lg"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
