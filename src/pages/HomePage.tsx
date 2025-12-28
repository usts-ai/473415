import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchFilters, { FilterState } from '../components/SearchFilters';
import PractitionerCard from '../components/PractitionerCard';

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

const mockPractitioners: Practitioner[] = [
  {
    id: 1,
    name: 'Sophie Martin',
    specialty: 'Naturopathie',
    location: 'Paris 15ème',
    price: 65,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop',
    description: 'Spécialisée en nutrition et phytothérapie, avec 10 ans d\'expérience.',
    verified: true,
  },
  {
    id: 2,
    name: 'Jean Dupont',
    specialty: 'Ostéopathie',
    location: 'Lyon 6ème',
    price: 70,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop',
    description: 'Ostéopathe D.O. spécialisé en troubles musculo-squelettiques.',
    verified: true,
  },
  {
    id: 3,
    name: 'Marie Chen',
    specialty: 'Acupuncture',
    location: 'Marseille 8ème',
    price: 60,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=300&fit=crop',
    description: 'Acupunctrice certifiée, formée en médecine traditionnelle chinoise.',
    verified: true,
  },
  {
    id: 4,
    name: 'Pierre Leroy',
    specialty: 'Sophrologie',
    location: 'Toulouse',
    price: 55,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop',
    description: 'Sophrologue certifié, spécialisé en gestion du stress et de l\'anxiété.',
    verified: false,
  },
  {
    id: 5,
    name: 'Emma Bernard',
    specialty: 'Hypnothérapie',
    location: 'Nice',
    price: 80,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1594824476968-48dfc9d0d1b1?w=400&h=300&fit=crop',
    description: 'Hypnothérapeute expérimentée, spécialisée dans les addictions et phobies.',
    verified: true,
  },
  {
    id: 6,
    name: 'Lucas Moreau',
    specialty: 'Réflexologie',
    location: 'Nantes',
    price: 50,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop',
    description: 'Réflexologue plantaire et palmaire, diplômé de l\'école française.',
    verified: true,
  },
];

const HomePage: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    specialty: '',
    location: '',
    priceRange: '',
    availability: '',
  });

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const filteredPractitioners = mockPractitioners.filter((practitioner) => {
    if (filters.specialty && practitioner.specialty !== filters.specialty) {
      return false;
    }
    if (filters.location && !practitioner.location.includes(filters.location)) {
      return false;
    }
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.includes('Moins')
        ? [0, 50]
        : filters.priceRange.includes('50€ - 70€')
        ? [50, 70]
        : filters.priceRange.includes('70€ - 100€')
        ? [70, 100]
        : [100, Infinity];
      if (practitioner.price < min || practitioner.price > max) {
        return false;
      }
    }
    return true;
  });

  const advantages = [
    {
      icon: '🔍',
      title: 'Recherche facile',
      description: 'Trouvez rapidement le praticien qui correspond à vos besoins.',
    },
    {
      icon: '✓',
      title: 'Praticiens vérifiés',
      description: 'Tous nos praticiens sont certifiés et vérifiés par notre équipe.',
    },
    {
      icon: '📅',
      title: 'Prise de rendez-vous',
      description: 'Réservez votre consultation en quelques clics, 24/7.',
    },
    {
      icon: '💬',
      title: 'Avis authentiques',
      description: 'Consultez les témoignages de patients pour faire votre choix.',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Recherchez',
      description: 'Utilisez nos filtres pour trouver le praticien idéal.',
    },
    {
      number: '2',
      title: 'Consultez',
      description: 'Découvrez le profil détaillé et les avis des patients.',
    },
    {
      number: '3',
      title: 'Réservez',
      description: 'Choisissez un créneau et confirmez votre rendez-vous.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] via-white to-[#E6E6FA]">
      <Header />

      <section id="accueil" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-12"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-[#98FF98] via-[#ADD8E6] to-[#98FF98] bg-clip-text text-transparent"
            >
              Votre bien-être commence ici
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-600 mb-8"
            >
              Connectez-vous avec les meilleurs praticiens de médecines douces et alternatives
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-shadow"
              >
                Trouver un praticien
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-gray-700 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-[#98FF98]"
              >
                Devenir praticien
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Recherchez votre praticien
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Utilisez notre moteur de recherche avancé pour trouver le praticien qui vous convient.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="text"
                      placeholder="Rechercher par nom, spécialité..."
                      className="flex-1 px-6 py-4 border border-gray-300 rounded-full focus:ring-2 focus:ring-[#98FF98] focus:border-transparent transition-all"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-full font-semibold shadow-lg"
                    >
                      Rechercher
                    </motion.button>
                  </div>
                </div>
                <div className="w-full md:w-96 h-64 bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] rounded-2xl flex items-center justify-center">
                  <span className="text-6xl">🌿</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="recherche" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-gray-800 mb-12"
          >
            Trouvez votre praticien idéal
          </motion.h2>
          <SearchFilters onFilterChange={handleFilterChange} />
        </div>
      </section>

      <section id="praticiens" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-gray-800 mb-12"
          >
            Nos praticiens recommandés
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPractitioners.map((practitioner, index) => (
              <PractitionerCard
                key={practitioner.id}
                practitioner={practitioner}
                index={index}
              />
            ))}
          </div>
          {filteredPractitioners.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-600 text-xl">
                Aucun praticien ne correspond à vos critères de recherche.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-gray-800 mb-12"
          >
            Pourquoi nous choisir ?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="text-5xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {advantage.title}
                </h3>
                <p className="text-gray-600">{advantage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="comment-ca-marche" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-gray-800 mb-12"
          >
            Comment ça marche ?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] rounded-2xl p-8 text-center shadow-lg">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-[#98FF98]">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/90">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-4xl text-[#98FF98]">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
