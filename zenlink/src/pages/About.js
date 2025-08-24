import React from 'react';

const About = () => {
  const features = [
    {
      icon: '🤖',
      title: 'AI în Stomatologie',
      description: 'Tehnologie avansată de inteligență artificială pentru diagnostic și planificare tratamente.'
    },
    {
      icon: '🔗',
      title: 'Conectare Inteligentă',
      description: 'Platformă care conectează pacienții, medicii și clinicile într-un ecosistem digital.'
    },
    {
      icon: '📱',
      title: 'Accesibilitate',
      description: 'Interfață intuitivă și accesibilă pentru toate tipurile de utilizatori.'
    },
    {
      icon: '🔄',
      title: 'Sincronizare',
      description: 'Integrare cu Google Calendar și alte platforme pentru gestionarea eficientă a programărilor.'
    }
  ];

  const team = [
    {
      name: 'Dr. Elena Popescu',
      role: 'CEO & Fondator',
      description: 'Stomatolog cu 15+ ani de experiență în domeniul medical digital.',
      avatar: '👩‍⚕️'
    },
    {
      name: 'Ing. Mihai Ionescu',
      role: 'CTO',
      description: 'Expert în tehnologii AI și dezvoltare software cu focus pe sănătate digitală.',
      avatar: '👨‍💻'
    },
    {
      name: 'Dr. Alexandru Dumitrescu',
      role: 'Director Medical',
      description: 'Specialist în inovații medicale și implementarea tehnologiilor în stomatologie.',
      avatar: '👨‍⚕️'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Despre <span className="text-primary-600">ZenLink</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            ZenLink este o platformă inovatoare care transformă modul în care pacienții, medicii și clinicile 
            interacționează în domeniul stomatologic prin tehnologia AI.
          </p>
        </section>

        {/* Mission Section */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Misiunea Noastră</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Să democratizăm accesul la îngrijirea stomatologică de calitate prin tehnologie, 
              să simplificăm procesul de programare și să îmbunătățim experiența atât pentru pacienți 
              cât și pentru profesioniștii din domeniul medical.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Ce Oferim</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Story Section */}
        <section className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-8 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Povestea Noastră</h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                ZenLink a fost fondat în 2023 de către o echipă de stomatologi și ingineri software 
                care au identificat nevoia unei soluții digitale complete pentru domeniul stomatologic din România.
              </p>
              <p>
                Am început cu o viziune simplă: să creăm o platformă care să facă programările stomatologice 
                la fel de ușoare ca o comandă online. De-a lungul timpului, am extins viziunea pentru a include 
                tehnologii AI avansate pentru diagnostic și planificare tratamente.
              </p>
              <p>
                Astăzi, ZenLink este folosit de sute de clinici și mii de pacienți din întreaga țară, 
                demonstrând că tehnologia poate transforma fundamental modul în care accesăm îngrijirea medicală.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Echipa Noastră</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Valorile Noastre</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💎</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Calitate</h3>
              <p className="text-gray-600">
                Ne angajăm să oferim cele mai bune soluții tehnologice pentru domeniul medical.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Siguranță</h3>
              <p className="text-gray-600">
                Protejăm datele personale și medicale cu cele mai înalte standarde de securitate.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Inovație</h3>
              <p className="text-gray-600">
                Căutăm constant noi modalități de a îmbunătăți experiența utilizatorilor.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Să Discutăm?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Suntem aici să răspundem la întrebările tale și să te ajutăm să descoperi 
            cum ZenLink poate transforma experiența ta în stomatologie.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-3">
              Contactează-ne
            </button>
            <button className="btn-secondary text-lg px-8 py-3">
              Programează o demonstrație
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
