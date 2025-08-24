# ZenLink - AI in Dentistry

ZenLink este o platformă inovatoare care transformă modul în care pacienții, medicii și clinicile interacționează în domeniul stomatologic prin tehnologia AI.

## 🚀 Caracteristici

- **Interfață modernă și responsivă** - Construită cu React și TailwindCSS
- **Navigare intuitivă** - Meniu cu toate paginile principale
- **Dashboard personalizat** - Diferite layout-uri pentru Pacient, Medic și Clinică
- **Filtrare avansată** - Pentru clinici și medici
- **Chat și inbox** - Sistem de mesaje între utilizatori
- **Integrare AI** - Placeholder pentru funcționalități AI viitoare
- **Google Calendar** - Placeholder pentru sincronizare calendar

## 🛠️ Tehnologii

- **Frontend**: React 18
- **Styling**: TailwindCSS
- **Routing**: React Router DOM
- **Build Tool**: Create React App
- **Font**: Inter (Google Fonts)

## 📁 Structura Proiectului

```
zenlink/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Navbar.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Clinici.js
│   │   ├── Medici.js
│   │   ├── Inbox.js
│   │   ├── About.js
│   │   └── Dashboard.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Instalare și Rulare

### Cerințe Preliminare
- Node.js (versiunea 16 sau mai nouă)
- npm sau yarn

### Pași de Instalare

1. **Clonează repository-ul**
   ```bash
   git clone <repository-url>
   cd zenlink
   ```

2. **Instalează dependențele**
   ```bash
   npm install
   ```

3. **Pornește aplicația în modul development**
   ```bash
   npm start
   ```

4. **Deschide browser-ul**
   Aplicația va fi disponibilă la `http://localhost:3000`

### Build pentru Production
```bash
npm run build
```

## 📱 Pagini Disponibile

### 🏠 Home
- Hero section cu titlu și descriere
- Butoane CTA pentru explorare și înregistrare
- 3 carduri pentru tipurile de cont (Pacient, Medic, Clinică)
- Secțiune de caracteristici cu placeholders pentru AI

### 🏥 Clinici
- Filtrare după locație, specializare și AI badge
- Grid de carduri pentru clinici cu informații detaliate
- Logo, nume, rating, proximitate, număr de medici

### 👨‍⚕️ Medici
- Filtrare după specializare, disponibilitate și AI badge
- Grid de carduri pentru medici cu profil complet
- Nume, specializare, prima disponibilitate, experiență

### 💬 Inbox
- Lista de conversații cu medicii și clinicile
- Interfață de chat cu mesaje
- Placeholder pentru chat-ul cu AI

### ℹ️ About
- Informații despre ZenLink și echipa
- Misiunea și valorile companiei
- Povestea și caracteristicile platformei

### 📊 Dashboard
- **Pacient**: Profil, programări, dosar medical
- **Medic**: Statistici, calendar, lista de pacienți
- **Clinică**: Overview, echipa medicală, statistici pacienți

## 🎨 Design System

### Culori
- **Primary**: Blue (50-900)
- **Secondary**: Gray (50-900)
- **Accent**: Green, Purple, Yellow pentru diverse elemente

### Componente
- **Buttons**: Primary (blue) și Secondary (white with border)
- **Cards**: White background cu shadow și border
- **Inputs**: Styling consistent cu focus states

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Grid layouts adaptabile

## 🔮 Funcționalități Viitoare

- **AI Chat**: Asistent inteligent pentru întrebări medicale
- **Google Calendar Integration**: Sincronizare automată cu calendarul personal
- **Backend Services**: API-uri pentru date reale
- **Authentication**: Sistem de login și înregistrare
- **Database**: Stocare persistență pentru utilizatori și date
- **Real-time Updates**: Notificări și actualizări în timp real

## 🧪 Testare

```bash
npm test
```

## 📦 Build

```bash
npm run build
```

## 🌐 Deployment

Aplicația poate fi deployată pe orice platformă care suportă aplicații React:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 🤝 Contribuții

1. Fork repository-ul
2. Creează un branch pentru feature (`git checkout -b feature/AmazingFeature`)
3. Commit schimbările (`git commit -m 'Add some AmazingFeature'`)
4. Push la branch (`git push origin feature/AmazingFeature`)
5. Deschide un Pull Request

## 📄 Licență

Acest proiect este licențiat sub licența MIT - vezi fișierul [LICENSE](LICENSE) pentru detalii.

## 📞 Contact

- **Website**: [zenlink.ro](https://zenlink.ro)
- **Email**: contact@zenlink.ro
- **Telefon**: +40 XXX XXX XXX

---

**ZenLink** - Transformăm stomatologia prin tehnologie AI 🦷✨
