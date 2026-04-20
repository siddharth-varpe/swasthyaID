# 🏥 SwasthyaID: Digital Health Record for Migrant Workers

![SwasthyaID Banner Placeholder](https://via.placeholder.com/1200x400.png?text=SwasthyaID+Platform)

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Powered_by-Firebase-orange.svg)](https://firebase.google.com/)
[![Gemini](https://img.shields.io/badge/AI-Google_Gemini-blueviolet.svg)](https://deepmind.google/technologies/gemini/)

## ⚠️ Problem Statement
Over 4.8 million migrant workers reside in Kerala, India. They frequently move between work sites, resulting in fragmented medical histories. Without a persistent digital identity, they face challenges in receiving consistent healthcare, particularly across language barriers.

## 💡 Solution Overview
SwasthyaID provides a persistent digital health passport anchored securely to a minimal Aadhaar footprint. 

- Multilingual access in 7 languages (Malayalam, Hindi, Bengali, Tamil, Telugu, Kannada, English)
- Portable Electronic Health Records matching National Digital Health Mission standards
- AI Medical Summarizer decoding complex diagnoses for uneducated populations
- Predictive disease outbreak modeling for government administrators

## 🏗 Architecture
- **Frontend**: React, TypeScript, TailwindCSS v3 (Warm Government Modernism)
- **Backend**: Firebase Auth, Firestore, Cloud Storage
- **Functions**: Node.js Firebase Functions
- **AI**: Google Gemini 1.5 Flash via Firebase Functions

## 🚀 Setup Instructions

1. **Clone & Install**
   \`\`\`bash
   git clone <repo-url>
   cd swasthyaid
   npm install
   \`\`\`

2. **Environment Configuration**
   Create a \`.env\` file in the root directory:
   \`\`\`env
   VITE_FIREBASE_API_KEY="your_api_key"
   VITE_FIREBASE_AUTH_DOMAIN="swasthyaid.firebaseapp.com"
   VITE_FIREBASE_PROJECT_ID="swasthyaid"
   VITE_FIREBASE_STORAGE_BUCKET="swasthyaid.appspot.com"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
   VITE_FIREBASE_APP_ID="your_app_id"
   \`\`\`

3. **Seed Demo Data (Optional)**
   \`\`\`bash
   npx ts-node scripts/seed.ts
   \`\`\`

4. **Run Locally**
   \`\`\`bash
   npm run dev
   \`\`\`

## 🛠 Features Matrix
- 🪪 **Worker Passport**: Unique `MI3946` ID + OTP Auth.
- 💬 **Gemini Health Assistant**: Voice-ready NLP chatbot for medical records.
- 📊 **Government Outbreak Map**: Recharts & Leaflet based analytics for disease surveillance.
- 📱 **Progressive Web App**: Offline caching strategies for critical medical data.

## 🔐 Security Standards
Complies with HIPAA via strict Firestore Role-Based Access Controls (RBAC). No raw Aadhaar numerical data ever exported or retrieved without masked verification.

## 👥 Credits
Built by Siddharth Varpe under the State Health Implementation Program.
License: MIT.
