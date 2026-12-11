# ⚡ InteractUp - Quick Start

## 🚀 3-Minute Launch Guide

### Step 1: Get Web3Forms Key (1 minute)
1. Visit [web3forms.com](https://web3forms.com/)
2. Enter your email
3. Copy the access key from your email

### Step 2: Add Key to App (30 seconds)
1. Open `src/App.jsx`
2. Find line ~1255: `const WEB3FORMS_KEY = 'YOUR_ACCESS_KEY_HERE';`
3. Replace with your key
4. Save file

### Step 3: Run & Test (1 minute)
```bash
npm run dev
```

Visit http://localhost:5173 and test:
- Click "Join Circle" button → Fill form → Submit
- Click "Enter 30s Speaker Booth" → Try simulation
- Check email for form submission ✉️
- Check localStorage for saved data 💾

### Step 4: Deploy (30 seconds)
```bash
npm run build
npx vercel --prod
```

Done! 🎉 Share your live URL!

---

## 🎯 Feature Testing Checklist

**Forms & Lead Capture:**
- [ ] Form submission works
- [ ] Email received
- [ ] Data saved to localStorage
- [ ] Success message shows

**Speaker Booth:**
- [ ] Simulation works
- [ ] Scores calculate correctly
- [ ] Copy/WhatsApp buttons work
- [ ] Leaderboard updates

**Videos:**
- [ ] Archive modal opens
- [ ] YouTube videos play
- [ ] Modal closes properly

**UI/UX:**
- [ ] Dark/light mode toggles
- [ ] Persona switching works
- [ ] Mobile responsive
- [ ] No console errors

---

## 📦 localStorage Keys to Check

Open DevTools → Application → Local Storage:

- `interactup_leads` - Form submissions
- `interactup_speech_history` - Speaking sessions
- `interactup_user_streak` - Your streak & credits

---

## 🐛 Quick Troubleshooting

**Forms not sending emails?**
→ Add Web3Forms key in src/App.jsx

**Mic not working?**
→ Use "Simulate Live Speech" button instead

**Videos not loading?**
→ Check internet connection, videos are on YouTube

**Build errors?**
→ Run `rm -rf node_modules && npm install`

---

## 📂 Project Structure

```
interactup-app/
├── src/
│   ├── App.jsx         ← All features (add Web3Forms key here!)
│   ├── index.css       ← Tailwind imports
│   └── main.jsx        ← Entry point
├── index.html          ← SEO & fonts
├── vite.config.js      ← Build config
└── package.json        ← Dependencies
```

---

## 🎨 Customization Quick Links

**Change Colors** (src/App.jsx):
- Line ~25: `#A89BFF` = Primary accent
- Line ~26: `#08080A` = Dark background

**Change Videos** (src/App.jsx):
- Line ~439: `SHOWCASE_ARCHIVE` array
- Update `youtubeEmbedUrl` fields

**Change Hero Text** (src/App.jsx):
- Line ~48: `PERSONAS` array
- Update `headline` and `subheadline`

---

## 💡 Pro Tips

1. **Test in Incognito** - Verify localStorage works for new users
2. **Check Mobile** - Use browser DevTools responsive mode
3. **Monitor Web3Forms** - Check spam folder for first email
4. **Backup localStorage** - Export data before clearing browser data
5. **Custom Domain** - Add on Vercel after deployment

---

## ✅ All Systems Go!

✨ Project initialized  
✨ Dependencies installed  
✨ Features implemented  
✨ Build tested  
✨ Ready to deploy  

**Just add your Web3Forms key and launch!** 🚀

---

Need help? Check these files:
- `README.md` - Feature overview
- `SETUP_COMPLETE.md` - Detailed guide
- `WEB3FORMS_SETUP.md` - Email setup
- `../IMPLEMENTATION_SUMMARY.md` - Complete documentation
