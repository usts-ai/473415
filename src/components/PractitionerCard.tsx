import React from 'react';
import { motion } from 'framer-motion';

interface Practitioner {
  id: number;
  name: string;
  specialty: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  verified: boolean;
}

interface PractitionerCardProps {
  practitioner: Practitioner;
  index: number;
}

const PractitionerCard: React.FC<PractitionerCardProps> = ({
  practitioner,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={practitioner.image}
          alt={practitioner.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        {practitioner.verified && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-4 right-4 bg-[#98FF98] text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1"
          >
            <span>✓</span>
            <span>Vérifié</span>
          </motion.div>
        )}
        <div className="absolute bottom-4 left-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-yellow-400">⭐</span>
          <span className="font-semibold text-gray-800">{practitioner.rating}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{practitioner.name}</h3>
        <p className="text-[#98FF98] font-semibold mb-2">{practitioner.specialty}</p>
        <p className="text-gray-600 text-sm mb-3 flex items-center">
          <span className="mr-2">📍</span>
          {practitioner.location}
        </p>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{practitioner.description}</p>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-gray-800">
            {practitioner.price}€
            <span className="text-sm font-normal text-gray-500">/séance</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-shadow"
          >
            Voir le profil
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PractitionerCard;
