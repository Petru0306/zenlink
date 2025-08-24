import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const accountTypes = [
    {
      title: 'Pacient',
      description: 'Găsește clinici și medici, programează-ți programările și gestionează-ți dosarul medical.',
      icon: '👤',
      color: 'bg-blue-500',
      link: '/dashboard'
    },
    {
      title: 'Medic',
      description: 'Gestionează-ți programările, pacienții și integrează-ți calendarul cu AI.',
      icon: '👨‍⚕️',
      color: 'bg-green-500',
      link: '/dashboard'
    },
    {
      title: 'Clinică',
      description: 'Administrează-ți echipa medicală, pacienții și optimizează-ți operațiunile.',
      icon: '🏥',
      color: 'bg-purple-500',
      link: '/dashboard'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            ZenLink
            <span className="block text-primary-600">AI in Dentistry</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Conectăm pacienții, medicii și clinicile prin tehnologia AI. 
            Programări inteligente, gestionare eficientă și experiență superioară în stomatologie.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/clinici" className="btn-primary text-lg px-8 py-3">
              Explore Clinici
            </Link>
            <Link to="/dashboard" className="btn-secondary text-lg px-8 py-3">
              Register
            </Link>
          </div>
        </div>
      </section>

      {/* Account Types Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Alege-ți tipul de cont
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              ZenLink oferă soluții personalizate pentru fiecare tip de utilizator din ecosistemul stomatologic.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {accountTypes.map((type, index) => (
              <div key={index} className="card text-center hover:scale-105 transition-transform duration-300">
                <div className={`w-20 h-20 ${type.color} rounded-full flex items-center justify-center mx-auto mb-6 text-4xl`}>
                  {type.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{type.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{type.description}</p>
                <Link 
                  to={type.link} 
                  className="btn-primary w-full"
                >
                  Începe acum
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Caracteristici avansate
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descoperă cum AI-ul transformă experiența în stomatologie.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Chat cu AI</h3>
              <p className="text-gray-600">Asistent AI inteligent pentru întrebări medicale și programări.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Integrare Google Calendar</h3>
              <p className="text-gray-600">Sincronizare automată cu calendarul personal pentru programări.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Gestionare inteligentă</h3>
              <p className="text-gray-600">Algoritmi AI pentru optimizarea programărilor și resurselor.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
