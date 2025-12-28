import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SearchFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  specialty: string;
  location: string;
  priceRange: string;
  availability: string;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ onFilterChange }) => {
  const [filters, setFilters] = useState<FilterState>({
    specialty: '',
    location: '',
    priceRange: '',
    availability: '',
  });

  const specialties = [
    'Toutes les spécialités',
    'Naturopathie',
    'Ostéopathie',
    'Acupuncture',
    'Sophrologie',
    'Hypnothérapie',
    'Réflexologie',
  ];

  const locations = [
    'Toutes les villes',
    'Paris',
    'Lyon',
    'Marseille',
    'Toulouse',
    'Nice',
    'Nantes',
  ];

  const priceRanges = [
    'Tous les tarifs',
    'Moins de 50€',
    '50€ - 70€',
    '70€ - 100€',
    'Plus de 100€',
  ];

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl p-6 mb-8"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Filtres de recherche</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Spécialité
          </label>
          <select
            value={filters.specialty}
            onChange={(e) => handleFilterChange('specialty', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98FF98] focus:border-transparent transition-all"
          >
            {specialties.map((spec) => (
              <option key={spec} value={spec === 'Toutes les spécialités' ? '' : spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Localisation
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98FF98] focus:border-transparent transition-all"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc === 'Toutes les villes' ? '' : loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tarif
          </label>
          <select
            value={filters.priceRange}
            onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98FF98] focus:border-transparent transition-all"
          >
            {priceRanges.map((range) => (
              <option key={range} value={range === 'Tous les tarifs' ? '' : range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Disponibilité
          </label>
          <select
            value={filters.availability}
            onChange={(e) => handleFilterChange('availability', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#98FF98] focus:border-transparent transition-all"
          >
            <option value="">Toutes</option>
            <option value="today">Aujourd'hui</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
          </select>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          const resetFilters = {
            specialty: '',
            location: '',
            priceRange: '',
            availability: '',
          };
          setFilters(resetFilters);
          onFilterChange(resetFilters);
        }}
        className="mt-6 px-6 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
      >
        Réinitialiser les filtres
      </motion.button>
    </motion.div>
  );
};

export default SearchFilters;
