# EcoSync - Smart Household Inventory & Sustainability Tracker

EcoSync is a modern, real-time web application designed to help households manage their inventory efficiently, track product expiry dates, and reduce food waste through smart insights and planning.

## 🚀 Problem Statement
Every year, billions of tons of food are wasted globally, much of it occurring at the household level due to forgotten items and expired products. Managing a household inventory manually is tedious, leading to overbuying, unnecessary spending, and environmental impact. **EcoSync** solves this by providing a centralized, real-time dashboard to track what you have, what's expiring, and what you need to buy.

## ✨ Features
- **Real-time Inventory Management**: Add, update, and track household items with ease.
- **Smart Expiry Tracking**: Visual indicators (Fresh, Expiring Soon, Expired) help you prioritize consumption.
- **Automated Shopping List**: A synchronized list to help you restock only what you truly need.
- **Sustainability Dashboard**: High-level overview of your inventory status and items requiring immediate attention.
- **Intelligent Notifications**: Real-time alerts for items nearing their expiry date in the last 7 days.
- **Premium User Experience**: A clean, high-visibility interface designed for speed and ease of use.
- **Firebase Integration**: Secure cloud storage ensures your data is accessible from any device.

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **Backend/Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Deployment**: Optimized for Vercel/Netlify

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- A Firebase account

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/ecosync.git
cd ecosync
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory and add your Firebase credentials:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Run Locally
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

### 5. Firebase Rules
Ensure your Firestore rules allow for read/write access (start in Test Mode for development):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

## 🤝 Contributing
Contributions are welcome! Feel free to open an issue or submit a pull request.

---
*Made with ❤️ for a more sustainable world.*
