import React, { useState } from 'react';

const Clinici = () => {
  const [filters, setFilters] = useState({
    location: '',
    specialization: '',
    aiBadge: false
  });

  const clinics = [
    {
      id: 1,
      name: 'Clinica Dentală Modernă',
      logo: '🏥',
      rating: 4.8,
      proximity: '2.3 km',
      doctors: 12,
      specialization: 'Ortodontie, Implantologie',
      aiBadge: true,
      location: 'București, Sector 1'
    },
    {
      id: 2,
      name: 'Smile Dental Center',
      logo: '🦷',
      rating: 4.6,
      proximity: '1.8 km',
      doctors: 8,
      specialization: 'Stomatologie generală, Estetică',
      aiBadge: false,
      location: 'București, Sector 2'
    },
    {
      id: 3,
      name: 'Dental Excellence',
      logo: '⭐',
      rating: 4.9,
      proximity: '3.1 km',
      doctors: 15,
      specialization: 'Chirurgie orală, Endodontie',
      aiBadge: true,
      location: 'București, Sector 3'
    },
    {
      id: 4,
      name: 'Clinica Stomatologică Pro',
      logo: '💎',
      rating: 4.7,
      proximity: '4.2 km',
      doctors: 10,
      specialization: 'Proteze, Estetică',
      aiBadge: false,
      location: 'București, Sector 4'
    },
    {
      id: 5,
      name: 'Dental Care Plus',
      logo: '🏆',
      rating: 4.5,
      proximity: '2.7 km',
      doctors: 6,
      specialization: 'Stomatologie pediatrică',
      aiBadge: true,
      location: 'București, Sector 5'
    },
    {
      id: 6,
      name: 'Clinica Dentală Premium',
      logo: '🌟',
      rating: 4.9,
      proximity: '1.5 km',
      doctors: 18,
      specialization: 'Toate specializările',
      aiBadge: true,
      location: 'București, Sector 6'
    }
  ];

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const filteredClinics = clinics.filter(clinic => {
    if (filters.location && !clinic.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.specialization && !clinic.specialization.toLowerCase().includes(filters.specialization.toLowerCase())) return false;
    if (filters.aiBadge && !clinic.aiBadge) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Clinici Dentare</h1>
          <p className="text-xl text-gray-600">Găsește clinica perfectă pentru nevoile tale</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Locație</label>
              <input
                type="text"
                placeholder="București, Sector..."
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Specializare</label>
              <input
                type="text"
                placeholder="Ortodontie, Implantologie..."
                value={filters.specialization}
                onChange={(e) => handleFilterChange('specialization', e.target.value)}
                className="input-field"
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.aiBadge}
                  onChange={(e) => handleFilterChange('aiBadge', e.target.checked)}
                  className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">AI Badge</span>
              </label>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => setFilters({ location: '', specialization: '', aiBadge: false })}
                className="btn-secondary w-full"
              >
                Resetează filtrele
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Găsite {filteredClinics.length} clinici
            {filters.location || filters.specialization || filters.aiBadge ? ' cu filtrele selectate' : ''}
          </p>
        </div>

        {/* Clinics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClinics.map((clinic) => (
            <div key={clinic.id} className="card hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{clinic.logo}</div>
                {clinic.aiBadge && (
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    AI
                  </div>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{clinic.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{clinic.location}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Rating:</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">⭐</span>
                    <span className="font-semibold">{clinic.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Distanță:</span>
                  <span className="font-semibold text-primary-600">{clinic.proximity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Medici:</span>
                  <span className="font-semibold">{clinic.doctors}</span>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Specializări:</p>
                <p className="text-sm font-medium text-gray-800">{clinic.specialization}</p>
              </div>
              
              <button className="btn-primary w-full">
                Vezi detalii
              </button>
            </div>
          ))}
        </div>

        {filteredClinics.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Nu s-au găsit clinici</h3>
            <p className="text-gray-600">Încearcă să modifici filtrele sau să cauți în altă zonă.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Clinici;
