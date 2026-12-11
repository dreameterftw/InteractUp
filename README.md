# InteractUp — Public Speaking & Execution Ecosystem

A fully functional React application for the InteractUp platform featuring:

## ✨ Implemented Features

### 1. **Lead Capture with Web3Forms**
- Real email submissions via Web3Forms API
- LocalStorage persistence for all submissions
- Loading states and error handling
- **Setup Required:** Add your Web3Forms access key in `src/App.jsx` (line ~1255)

### 2. **30-Second Speaker Booth with Persistence**
- Live microphone speech recognition
- AI speech simulation fallback
- Real-time fluency diagnostics (WPM, fillers, relevance)
- Speech history saved to localStorage
- WhatsApp sharing functionality
- Automatic Streak Arena integration

### 3. **Dynamic Streak Arena Leaderboard**
- User scores automatically added after speaking sessions
- Persistent IU Credits (+120 per session)
- Streak counter (+1 day per session)
- LocalStorage persistence across page refreshes

### 4. **Real YouTube Video Embeds**
- Ethereal Archives modal plays actual YouTube videos
- Responsive 16:9 iframe players
- Three example videos embedded

## 🚀 Setup Instructions

### 1. Install Dependencies (if not done yet)
```bash
npm install
```

### 2. Configure Web3Forms
1. Go to [web3forms.com](https://web3forms.com/)
2. Enter your email and get your free Access Key
3. Open `src/App.jsx` and find line ~1255
4. Replace `'YOUR_ACCESS_KEY_HERE'` with your actual key

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

### 5. Deploy to Vercel
```bash
npx vercel --prod
```

## 📦 LocalStorage Keys

The app uses these localStorage keys:
- `interactup_leads` - Form submissions
- `interactup_speech_history` - Speaking session diagnostics
- `interactup_user_streak` - User streak and IU credits

## 🎨 Design Features

- **Dark/Light Mode** toggle (bottom-left pill)
- **Responsive Design** for mobile, tablet, and desktop
- **Tailwind CSS v4** with custom periwinkle color scheme
- **Inter & JetBrains Mono** typography
- **COSMOS-inspired** orbital hero animation
- **Smooth animations** throughout

## 🛠 Tech Stack

- **Vite** - Build tool
- **React 18** - UI framework
- **Tailwind CSS v4** - Styling
- **Lucide React** - Icons
- **Web3Forms** - Email submissions
- **Browser APIs** - Speech Recognition, LocalStorage

## 📝 Notes

- Speech recognition works best in Chrome/Edge browsers
- Microphone permission required for live recording
- Falls back to simulation if mic unavailable
- All form submissions are sent via email and saved locally
- YouTube embeds require internet connection

## 🎯 What's Working

✅ Form submissions with Web3Forms integration  
✅ LocalStorage persistence for leads  
✅ 30-second speaker booth with real diagnostics  
✅ Speech history tracking  
✅ Streak Arena with dynamic leaderboard  
✅ WhatsApp sharing  
✅ YouTube video embeds in archive modal  
✅ Dark/light mode toggle  
✅ Responsive design  
✅ All persona switching logic  
✅ All ecosystem filters  

## 🚀 Ready to Deploy!

Once you've added your Web3Forms key, the app is ready to deploy to Vercel.
