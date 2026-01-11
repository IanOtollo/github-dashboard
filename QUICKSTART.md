# ⚡ QUICK START - Get Running in 5 Minutes

## 🎯 Goal
Get the dashboard running locally on your machine RIGHT NOW.

## 📋 What You Need
- Node.js installed (check: `node --version`)
- A GitHub account
- 5 minutes of your time

---

## 🚀 Steps

### 1. Open Terminal in Project Folder
```bash
cd github-dashboard
```

### 2. Install Everything
```bash
npm install
```
⏱️ Takes 1-2 minutes

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open Browser
The app automatically opens at: **http://localhost:3000**

---

## 🔑 First Time Login

### Step 1: Get GitHub Token

1. Go to: https://github.com/settings/tokens/new
2. Name: `Dashboard Access`
3. Check these boxes:
   - ✅ `repo` (all)
   - ✅ `workflow`
   - ✅ `user:read`
4. Click "Generate token"
5. **COPY THE TOKEN** (you won't see it again!)

### Step 2: Login

1. Enter username: `IanOtollo`
2. Paste your token
3. Click "Connect to GitHub"

**BOOM! 🎉 You're in!**

---

## ✅ What You Should See

- ✅ Your GitHub profile picture
- ✅ Repository count
- ✅ Follower count
- ✅ Contribution graph (green squares)
- ✅ Recent activity feed
- ✅ Top repositories

---

## 🎮 Try These Features

1. **Toggle Automation**
   - Click "Disable Automation" button
   - See status change to "Inactive"
   - Click "Enable Automation"
   - Status back to "Active"

2. **Run Manual Test**
   - Click "Run Now" button
   - Wait 2 seconds
   - See success message

3. **Customize Settings**
   - Click "Settings" in navbar
   - Change commit messages
   - Adjust min/max commits
   - Click "Save Settings"

4. **View Repos**
   - Scroll to "Top Repositories"
   - Click any repo name
   - Opens in new tab

---

## 🐛 Troubleshooting

**"Cannot GET /" error**
```bash
# Kill the server (Ctrl+C)
# Restart it
npm run dev
```

**Login doesn't work**
- Check token has correct permissions
- Verify username is exact (case-sensitive)
- Token must start with `ghp_`

**Dashboard looks broken**
- Clear browser cache (Ctrl+Shift+R)
- Check console for errors (F12)

**"Module not found" error**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🚀 Next Steps

### Deploy It Live
See **DEPLOYMENT.md** for:
- Deploy to Vercel (2 minutes)
- Get custom domain
- Share with the world

### Customize It
- Change colors in `tailwind.config.js`
- Add more stats
- Integrate more GitHub features

---

## 💡 Pro Tips

1. **Save Token Securely**
   - Use password manager
   - Don't commit to git
   - Regenerate if compromised

2. **Multiple Accounts**
   - Use different tokens
   - Logout/login to switch

3. **Desktop App**
   - Works as PWA
   - Install from browser menu

---

## 🎉 You Did It!

**Working dashboard in 5 minutes!**

Now you can:
- ✅ Monitor GitHub activity
- ✅ Control automation
- ✅ Impress clients
- ✅ Add to portfolio

**Questions?** Check README.md or email ianotollo@gmail.com

---

**Built by IOM Techs** 🚀
