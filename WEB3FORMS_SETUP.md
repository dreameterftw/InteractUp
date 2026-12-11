# 📧 Web3Forms Setup Guide

## Why Web3Forms?

Web3Forms is a **100% free** service that sends form submissions directly to your email **without requiring a backend server**. Perfect for static sites deployed on Vercel!

## Quick Setup (2 minutes)

### Step 1: Get Your Access Key

1. Go to [web3forms.com](https://web3forms.com/)
2. Enter your email address (where you want to receive submissions)
3. Click "Get Access Key"
4. Check your email and **copy the Access Key** (looks like: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)

### Step 2: Add Key to Your App

1. Open `src/App.jsx` in your code editor
2. Find line **~1255** (search for `WEB3FORMS_KEY`)
3. Replace this:
   ```javascript
   const WEB3FORMS_KEY = 'YOUR_ACCESS_KEY_HERE';
   ```
   
   With your actual key:
   ```javascript
   const WEB3FORMS_KEY = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
   ```

4. Save the file

### Step 3: Test It!

1. Run the dev server:
   ```bash
   npm run dev
   ```

2. Click "Join Circle" or "Partner" button
3. Fill out the form
4. Submit
5. Check your email! 📧

## What Gets Sent?

Every form submission includes:
- **Name** - User's full name
- **Email** - User's email address
- **Role** - Which persona they selected (Students, Colleges, Companies, Founders)
- **Interest** - What they're interested in (e.g., "Core Speaking Community")
- **Organization** - Their college/company/city (optional field)
- **Subject Line** - Auto-generated: "New InteractUp [Role] Lead: [Interest]"

## Example Email You'll Receive

```
Subject: New InteractUp Students & Youth Lead: Join Community Circle

Name: Aarav Sharma
Email: aarav@example.com
Role: Students & Youth
Interest: Join Community Circle
Organization: Delhi University

---
Sent via Web3Forms
```

## Also Saved to LocalStorage

Even if Web3Forms is unavailable, all submissions are **automatically saved** to the browser's localStorage under the key `interactup_leads`.

To view saved leads:
1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Find `interactup_leads`

## Features Included

✅ **Loading State** - Button shows "Submitting..." during submission  
✅ **Error Handling** - Shows user-friendly error if submission fails  
✅ **Success Screen** - Confirms submission with user's name  
✅ **Offline Backup** - All submissions saved to localStorage  
✅ **Spam Protection** - Web3Forms has built-in spam filtering  
✅ **No Rate Limits** - Unlimited submissions on free plan  

## Advanced: Custom Configuration

Want to customize the email? Edit the `handleJoinSubmit` function in `src/App.jsx` (~line 1270):

```javascript
body: JSON.stringify({
  access_key: WEB3FORMS_KEY,
  name: joinName,
  email: joinEmail,
  role: joinRole,
  interest: joinInterest,
  organization: joinOrg || 'Not provided',
  subject: `New InteractUp ${joinRole} Lead: ${joinInterest}`,
  // Add custom fields here:
  // redirect: 'https://yoursite.com/thank-you',
  // from_name: 'InteractUp Platform',
}),
```

### Available Options:
- `redirect` - URL to redirect after submission
- `from_name` - Custom sender name in email
- `cc` - CC email address
- `replyto` - Custom reply-to address
- `webhook` - Webhook URL for integrations

See all options: [web3forms.com/docs](https://web3forms.com/docs)

## Troubleshooting

### "Submission failed" error?
- Double-check your access key is correct
- Ensure you have internet connection
- Check browser console (F12) for detailed error

### Not receiving emails?
- Check spam/junk folder
- Verify the email used to get the access key
- Wait a few minutes (can take 1-2 min for first email)

### Want multiple recipients?
Get a separate access key for each email, or use the `cc` field:
```javascript
cc: 'second-email@example.com'
```

## Alternative: Use Your Own Email Service

If you prefer your own email service:

1. **Formspree** - Similar to Web3Forms, free tier available
2. **EmailJS** - Client-side email service
3. **Backend API** - Build your own with Node.js/Express

The localStorage backup still works regardless!

## Security Note

✅ Your access key is **safe to expose** in client-side code  
✅ It only allows sending to YOUR pre-configured email  
✅ No one can change the recipient email  
✅ Web3Forms has spam protection built-in  

---

**You're all set!** Add your key and start receiving submissions. 🎉
