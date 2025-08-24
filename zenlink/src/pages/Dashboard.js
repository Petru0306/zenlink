import React, { useState } from 'react';

const Dashboard = () => {
  const [userType, setUserType] = useState('pacient');

  const userTypes = [
    { id: 'pacient', name: 'Pacient', icon: '👤' },
    { id: 'medic', name: 'Medic', icon: '👨‍⚕️' },
    { id: 'clinica', name: 'Clinică', icon: '🏥' }
  ];

  const PacientDashboard = () => (
    <div className="space-y-6">
      {/* Profile Section */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-2xl">
            👤
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Ion Popescu</h3>
            <p className="text-gray-600">Pacient</p>
            <p className="text-sm text-gray-500">Membru din 2023</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card text-center hover:shadow-md transition-shadow duration-200 cursor-pointer">
          <div className="text-3xl mb-2">📅</div>
          <h4 className="font-semibold text-gray-900">Programări</h4>
          <p className="text-sm text-gray-600">3 programări active</p>
        </div>
        <div className="card text-center hover:shadow-md transition-shadow duration-200 cursor-pointer">
          <div className="text-3xl mb-2">📋</div>
          <h4 className="font-semibold text-gray-900">Istoric</h4>
          <p className="text-sm text-gray-600">12 consultații</p>
        </div>
        <div className="card text-center hover:shadow-md transition-shadow duration-200 cursor-pointer">
          <div className="text-3xl mb-2">💬</div>
          <h4 className="font-semibold text-gray-900">Chat AI</h4>
          <p className="text-sm text-gray-600">Întrebări medicale</p>
        </div>
      </div>

      {/* Appointments */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Programări Următoare</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">👩‍⚕️</div>
              <div>
                <p className="font-medium text-gray-900">Dr. Maria Popescu</p>
                <p className="text-sm text-gray-600">Ortodontie</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium text-gray-900">Miercuri, 15:00</p>
              <p className="text-sm text-gray-600">Clinica Dentală Modernă</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">👨‍⚕️</div>
              <div>
                <p className="font-medium text-gray-900">Dr. Alexandru Ionescu</p>
                <p className="text-sm text-gray-600">Implantologie</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium text-gray-900">Vineri, 10:00</p>
              <p className="text-sm text-gray-600">Dental Excellence</p>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Files */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Dosarul Medical</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Radiografii</h4>
            <p className="text-sm text-gray-600">5 fișiere</p>
            <button className="text-primary-600 text-sm hover:underline mt-2">Vezi toate</button>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Analize</h4>
            <p className="text-sm text-gray-600">3 rezultate</p>
            <button className="text-primary-600 text-sm hover:underline mt-2">Vezi toate</button>
          </div>
        </div>
      </div>
    </div>
  );

  const MedicDashboard = () => (
    <div className="space-y-6">
      {/* Profile Section */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-2xl">
            👨‍⚕️
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Dr. Alexandru Ionescu</h3>
            <p className="text-gray-600">Implantologie - Dental Excellence</p>
            <p className="text-sm text-gray-500">12 ani experiență</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600">24</div>
          <p className="text-sm text-gray-600">Programări astăzi</p>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">156</div>
          <p className="text-sm text-gray-600">Pacienți luna aceasta</p>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600">4.8</div>
          <p className="text-sm text-gray-600">Rating mediu</p>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600">89%</div>
          <p className="text-sm text-gray-600">Satisfacție pacienți</p>
        </div>
      </div>

      {/* Calendar Placeholder */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Calendar Programări</h3>
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <div className="text-4xl mb-4">📅</div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">Integrare Google Calendar</h4>
          <p className="text-gray-600 mb-4">
            Sincronizează-ți calendarul cu programările din ZenLink pentru o gestionare eficientă.
          </p>
          <button className="btn-primary">
            Conectează Calendarul
          </button>
        </div>
      </div>

      {/* Patients List */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Pacienți Recenti</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-sm">
                IP
              </div>
              <div>
                <p className="font-medium text-gray-900">Ion Popescu</p>
                <p className="text-sm text-gray-600">Ultima vizită: 2 zile în urmă</p>
              </div>
            </div>
            <button className="text-primary-600 text-sm hover:underline">Vezi profil</button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm">
                AM
              </div>
              <div>
                <p className="font-medium text-gray-900">Ana Marinescu</p>
                <p className="text-sm text-gray-600">Ultima vizită: 1 săptămână în urmă</p>
              </div>
            </div>
            <button className="text-primary-600 text-sm hover:underline">Vezi profil</button>
          </div>
        </div>
      </div>
    </div>
  );

  const ClinicaDashboard = () => (
    <div className="space-y-6">
      {/* Profile Section */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-2xl">
            🏥
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Clinica Dentală Modernă</h3>
            <p className="text-gray-600">București, Sector 1</p>
            <p className="text-sm text-gray-500">12 medici, 150+ pacienți</p>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600">12</div>
          <p className="text-sm text-gray-600">Medici activi</p>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">156</div>
          <p className="text-sm text-gray-600">Programări astăzi</p>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600">1,247</div>
          <p className="text-sm text-gray-600">Pacienți luna aceasta</p>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-purple-600">4.7</div>
          <p className="text-sm text-gray-600">Rating mediu clinică</p>
        </div>
      </div>

      {/* Doctors Overview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Echipa Medicală</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3 mb-3">
              <div className="text-2xl">👩‍⚕️</div>
              <div>
                <h4 className="font-medium text-gray-900">Dr. Maria Popescu</h4>
                <p className="text-sm text-gray-600">Ortodontie</p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <p>Programări: 18 astăzi</p>
              <p>Rating: 4.9 ⭐</p>
            </div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3 mb-3">
              <div className="text-2xl">👨‍⚕️</div>
              <div>
                <h4 className="font-medium text-gray-900">Dr. Victor Marinescu</h4>
                <p className="text-sm text-gray-600">Chirurgie orală</p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <p>Programări: 12 astăzi</p>
              <p>Rating: 4.7 ⭐</p>
            </div>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3 mb-3">
              <div className="text-2xl">👩‍⚕️</div>
              <div>
                <h4 className="font-medium text-gray-900">Dr. Elena Dumitrescu</h4>
                <p className="text-sm text-gray-600">Stomatologie generală</p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <p>Programări: 22 astăzi</p>
              <p>Rating: 4.8 ⭐</p>
            </div>
          </div>
        </div>
      </div>

      {/* Patients Overview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Pacienți</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Statistici Pacienți</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total pacienți:</span>
                <span className="font-medium">2,847</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Pacienți noi (luna aceasta):</span>
                <span className="font-medium">156</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Pacienți recurenți:</span>
                <span className="font-medium">1,892</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Programări Următoare</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Astăzi:</span>
                <span className="font-medium">156</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Mâine:</span>
                <span className="font-medium">142</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Săptămâna aceasta:</span>
                <span className="font-medium">1,024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => {
    switch (userType) {
      case 'pacient':
        return <PacientDashboard />;
      case 'medic':
        return <MedicDashboard />;
      case 'clinica':
        return <ClinicaDashboard />;
      default:
        return <PacientDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Dashboard</h1>
          <p className="text-xl text-gray-600">Gestionați-ți contul și activitatea</p>
        </div>

        {/* User Type Toggle */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tipul de cont</h3>
          <div className="flex flex-wrap gap-3">
            {userTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setUserType(type.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors duration-200 ${
                  userType === type.id
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl">{type.icon}</span>
                <span className="font-medium">{type.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Content */}
        {renderDashboard()}

        {/* AI Integration Section */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🤖 Integrare AI</h3>
            <p className="text-gray-600 mb-6">
              Descoperă cum AI-ul poate optimiza experiența ta în ZenLink
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Testează AI-ul
              </button>
              <button className="btn-secondary">
                Vezi demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
