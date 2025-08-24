import React, { useState } from 'react';

const Inbox = () => {
  const [selectedConversation, setSelectedConversation] = useState(0);

  const conversations = [
    {
      id: 1,
      name: 'Dr. Maria Popescu',
      clinic: 'Clinica Dentală Modernă',
      lastMessage: 'Bună! Vă pot programa pentru miercuri la 15:00?',
      time: '10:30',
      unread: true,
      avatar: '👩‍⚕️',
      messages: [
        { id: 1, sender: 'doctor', text: 'Bună! Vă pot programa pentru miercuri la 15:00?', time: '10:30' },
        { id: 2, sender: 'patient', text: 'Da, perfect! Mulțumesc.', time: '10:32' },
        { id: 3, sender: 'doctor', text: 'Excelent! Vă aștept miercuri la 15:00. Aveți întrebări?', time: '10:35' }
      ]
    },
    {
      id: 2,
      name: 'Dr. Alexandru Ionescu',
      clinic: 'Dental Excellence',
      lastMessage: 'Rezultatele analizelor sunt gata. Vă pot programa pentru consultație.',
      time: '09:15',
      unread: false,
      avatar: '👨‍⚕️',
      messages: [
        { id: 1, sender: 'doctor', text: 'Rezultatele analizelor sunt gata. Vă pot programa pentru consultație.', time: '09:15' }
      ]
    },
    {
      id: 3,
      name: 'Dr. Elena Dumitrescu',
      clinic: 'Smile Dental Center',
      lastMessage: 'Mulțumesc pentru feedback! Sunt bucuroasă că sunteți mulțumit de tratament.',
      time: 'ieri',
      unread: false,
      avatar: '👩‍⚕️',
      messages: [
        { id: 1, sender: 'patient', text: 'Mulțumesc pentru tratamentul excelent!', time: 'ieri' },
        { id: 2, sender: 'doctor', text: 'Mulțumesc pentru feedback! Sunt bucuroasă că sunteți mulțumit de tratament.', time: 'ieri' }
      ]
    },
    {
      id: 4,
      name: 'Dr. Victor Marinescu',
      clinic: 'Clinica Stomatologică Pro',
      lastMessage: 'Vă trimit un reminder pentru programarea de mâine la 10:00.',
      time: '2 zile',
      unread: false,
      avatar: '👨‍⚕️',
      messages: [
        { id: 1, sender: 'doctor', text: 'Vă trimit un reminder pentru programarea de mâine la 10:00.', time: '2 zile' }
      ]
    },
    {
      id: 5,
      name: 'Dr. Ana Vasilescu',
      clinic: 'Dental Care Plus',
      lastMessage: 'Consultația a fost reprogramată pentru vineri la 14:00. Vă rog să confirmați.',
      time: '3 zile',
      unread: false,
      avatar: '👩‍⚕️',
      messages: [
        { id: 1, sender: 'doctor', text: 'Consultația a fost reprogramată pentru vineri la 14:00. Vă rog să confirmați.', time: '3 zile' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Inbox</h1>
          <p className="text-xl text-gray-600">Gestionați conversațiile cu medicii și clinicile</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex h-[600px]">
            {/* Conversations List */}
            <div className="w-1/3 border-r border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Conversații</h3>
              </div>
              <div className="overflow-y-auto h-full">
                {conversations.map((conversation, index) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(index)}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
                      selectedConversation === index ? 'bg-primary-50 border-primary-200' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{conversation.avatar}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-gray-900 truncate">
                            {conversation.name}
                          </h4>
                          <span className="text-xs text-gray-500">{conversation.time}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{conversation.clinic}</p>
                        <p className="text-sm text-gray-700 truncate mt-1">
                          {conversation.lastMessage}
                        </p>
                        {conversation.unread && (
                          <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {selectedConversation !== null ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{conversations[selectedConversation].avatar}</div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {conversations[selectedConversation].name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {conversations[selectedConversation].clinic}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                    <div className="space-y-4">
                      {conversations[selectedConversation].messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              message.sender === 'patient'
                                ? 'bg-primary-600 text-white'
                                : 'bg-white text-gray-900 border border-gray-200'
                            }`}
                          >
                            <p className="text-sm">{message.text}</p>
                            <p className={`text-xs mt-1 ${
                              message.sender === 'patient' ? 'text-primary-100' : 'text-gray-500'
                            }`}>
                              {message.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200 bg-white">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Scrieți un mesaj..."
                        className="flex-1 input-field"
                      />
                      <button className="btn-primary">
                        Trimite
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">💬</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Selectați o conversație</h3>
                    <p className="text-gray-600">Alegeți o conversație din lista din stânga pentru a începe să scrieți.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* AI Chat Section */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">💬 Chat cu AI</h3>
            <p className="text-gray-600 mb-6">
              Asistent AI inteligent pentru întrebări medicale și programări
            </p>
            <div className="flex justify-center space-x-4">
              <button className="btn-primary">
                Începe chat-ul cu AI
              </button>
              <button className="btn-secondary">
                Vezi istoricul
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inbox;
