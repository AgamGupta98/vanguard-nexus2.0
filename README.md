# Vanguard Nexus: Emergency Response System

Vanguard Nexus is a state-of-the-art mobile-first application designed for emergency orchestration and citizen safety.

## 🚀 Ways to Run the Application

There are several ways to run and test this application:

### 1. Standard Development Mode (Local)
Best for making changes and seeing them instantly.
```bash
npm run dev
```
Accessible at: `http://localhost:5173`

### 2. Network Mode (Mobile Testing)
Run this to test the app on your phone or other devices on the same Wi-Fi.
```bash
npm run host
```
Look for the **Network** IP in the terminal (e.g., `http://192.168.1.10:5173`).

### 3. Production Preview
Builds the app for production and runs a local server to test the final bundle.
```bash
npm run serve
```

## ✨ New Features Fixed & Added

### 🗺️ Interactive Map Page
A dedicated page for tracking emergency zones, hospitals, and safe locations. Accessible from the Bottom Nav or the Guest Dashboard.

### 🤖 AI Triage Assistant (Chatbot)
A functional chatbot interface that provides emergency guidance, safety procedures, and real-time support using AI-driven logic.

### 🔗 Full Functional Setup
- **Unified Navigation**: Seamless switching between Home, Map, Chat, and Settings.
- **Cross-Role Support**: Different views for Citizens (Guests) and Responders (Admins).
- **Live Sync Mockup**: Real-time incident updates across the application.

## 🛠️ Technology Stack
- **Frontend**: React 19 + Vite
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (Modern, Responsive)
- **Routing**: React Router 7

---

> [!IMPORTANT]
> To log in as a **Responder**, use the code `1234` (Mock Auth).
> To trigger an **SOS**, use the Guest dashboard or the red SOS button in the Bottom Nav.
