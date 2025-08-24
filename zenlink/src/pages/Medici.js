import React, { useState } from 'react';

const Medici = () => {
  const [filters, setFilters] = useState({
    specialization: '',
    availability: '',
    aiBadge: false
  });

  const doctors = [
    {
      id: 1,
      name: 'Dr. Maria Popescu',
      specialization: 'Ortodontie',
      availability: 'Luni, 15:00',
      aiBadge: true,
      rating: 4.9,
      experience: '15 ani',
      clinic: 'Clinica Dentală Modernă',
      avatar: '👩‍⚕️'
    },
    {
      id: 2,
      name: 'Dr. Alexandru Ionescu',
      specialization: 'Implantologie',
      availability: 'Marți, 10:00',
      aiBadge: false,
      rating: 4.7,
      experience: '12 ani',
      clinic: 'Dental Excellence',
      avatar: '👨‍⚕️'
    },
    {
      id: 3,
      name: 'Dr. Elena Dumitrescu',
      specialization: 'Stomatologie generală',
      availability: 'Miercuri, 14:00',
      aiBadge: true,
      rating: 4.8,
      experience: '8 ani',
      clinic: 'Smile Dental Center',
      avatar: '👩‍⚕️'
    },
    {
      id: 4,
      name: 'Dr. Victor Marinescu',
      specialization: 'Chirurgie orală',
      availability: 'Joi, 16:00',
      aiBadge: false,
      rating: 4.6,
      experience: '20 ani',
      clinic: 'Clinica Stomatologică Pro',
      avatar: '👨‍⚕️'
    },
    {
      id: 5,
      name: 'Dr. Ana Vasilescu',
      specialization: 'Endodontie',
      availability: 'Vineri, 11:00',
      aiBadge: true,
      rating: 4.9,
      experience: '10 ani',
      clinic: 'Dental Care Plus',
      avatar: '👩‍⚕️'
    },
    {
      id: 6,
      name: 'Dr. Mihai Constantinescu',
      specialization: 'Proteze dentare',
      availability: 'Sâmbătă, 09:00',
      aiBadge: false,
      rating: 4.5,
      experience: '18 ani',
      clinic: 'Clinica Dentală Premium',
      avatar: '👨‍⚕️'
    },
    {
      id: 7,
      name: 'Dr. Cristina Munteanu',
      specialization: 'Stomatologie pediatrică',
      availability: 'Luni, 13:00',
      aiBadge: true,
      rating: 4.8,
      experience: '6 ani',
      clinic: 'Dental Care Plus',
      avatar: '👩‍⚕️'
    },
    {
      id: 8,
      name: 'Dr. Radu Stanescu',
      specialization: 'Estetică dentală',
      availability: 'Marți, 17:00',
      aiBadge: false,
      rating: 4.7,
      experience: '14 ani',
      clinic: 'Smile Dental Center',
      avatar: '👨‍⚕️'
    }
  ];

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const filteredDoctors = doctors.filter(doctor => {
    if (filters.specialization && !doctor.specialization.toLowerCase().includes(filters.specialization.toLowerCase())) return false;
    if (filters.availability && !doctor.availability.toLowerCase().includes(filters.availability.toLowerCase())) return false;
    if (filters.aiBadge && !doctor.aiBadge) return false;
    return true;
  });

  const specializations = [...new Set(doctors.map(d => d.specialization))];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Medici Stomatologi</h1>
          <p className="text-xl text-gray-600">Găsește medicul perfect pentru tratamentul tău</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Specializare</label>
              <select
                value={filters.specialization}
                onChange={(e) => handleFilterChange('specialization', e.target.value)}
                className="input-field"
              >
                <option value="">Toate specializările</option>
                {specializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Disponibilitate</label>
              <input
                type="text"
                placeholder="Luni, 15:00..."
                value={filters.availability}
                onChange={(e) => handleFilterChange('availability', e.target.value)}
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
                onClick={() => setFilters({ specialization: '', availability: '', aiBadge: false })}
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
            Găsiți {filteredDoctors.length} medici
            {filters.specialization || filters.availability || filters.aiBadge ? ' cu filtrele selectate' : ''}
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="card hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{doctor.avatar}</div>
                {doctor.aiBadge && (
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    AI
                  </div>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{doctor.name}</h3>
              <p className="text-primary-600 font-semibold mb-1">{doctor.specialization}</p>
              <p className="text-gray-600 text-sm mb-3">{doctor.clinic}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Rating:</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">⭐</span>
                    <span className="font-semibold">{doctor.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Experiență:</span>
                  <span className="font-semibold">{doctor.experience}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Prima disponibilitate:</span>
                  <span className="font-semibold text-green-600">{doctor.availability}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button className="btn-primary flex-1">
                  Programează
                </button>
                <button className="btn-secondary flex-1">
                  Profil
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Nu s-au găsit medici</h3>
            <p className="text-gray-600">Încearcă să modifici filtrele sau să cauți altă specializare.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Medici;
