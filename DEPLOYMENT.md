# DEPLOYMENT GUIDE
Complete guide to deploying GitHub Activity Dashboard

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended - Fastest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/IanOtollo/github-dashboard.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repo
   - Click "Deploy"
   - **Done!** Your app is live in ~2 minutes

3. **Custom Domain (Optional)**
   - Vercel dashboard → Settings → Domains
   - Add your domain
   - Update DNS records

**Your URL**: `your-project.vercel.app`

---

### Option 2: Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify Drop**
   - Go to https://app.netlify.com/drop
   - Drag and drop the `dist` folder
   - **Done!**

**OR via Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

**Your URL**: `your-project.netlify.app`

---

### Option 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**
   - Repo → Settings → Pages
   - Source: gh-pages branch
   - **Done!**

**Your URL**: `IanOtollo.github.io/github-dashboard`

---

### Option 4: Railway

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Deploy**
   ```bash
   railway login
   railway init
   railway up
   ```

**Your URL**: Auto-generated Railway URL

---

### Option 5: Render

1. **Push to GitHub** (see Vercel step 1)

2. **Deploy to Render**
   - Go to https://render.com
   - New → Static Site
   - Connect your repo
   - Build command: `npm run build`
   - Publish directory: `dist`
   - **Deploy!**

**Your URL**: `your-project.onrender.com`

---

## 🌐 Custom Domain Setup

### Vercel
1. Dashboard → Settings → Domains
2. Add domain: `dashboard.iomtechs.com`
3. Add DNS records at your registrar:
   ```
   Type: CNAME
   Name: dashboard
   Value: cname.vercel-dns.com
   ```

### Netlify
1. Site settings → Domain management
2. Add custom domain
3. Update DNS:
   ```
   Type: CNAME
   Name: dashboard
   Value: your-site.netlify.app
   ```

---

## ✅ Post-Deployment Checklist

- [ ] Test login with GitHub token
- [ ] Verify dashboard loads correctly
- [ ] Check all stats display properly
- [ ] Test automation toggle
- [ ] Verify settings save
- [ ] Test on mobile devices
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS (auto on Vercel/Netlify)

---

## 🔒 Environment Variables (If needed)

Currently not required as we use GitHub token directly.

If you want to add backend later:
```env
VITE_API_URL=https://your-api.com
VITE_GITHUB_CLIENT_ID=your-client-id
```

---

## 🎨 Branding Your Deployment

### Change App Title
Edit `index.html`:
```html
<title>Your Brand | GitHub Dashboard</title>
```

### Update Footer/Credits
Edit `src/pages/Login.jsx`:
```jsx
Built by Your Name
```

---

## 📊 Analytics (Optional)

### Add Google Analytics

1. Get tracking ID from analytics.google.com
2. Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
```

### Add Vercel Analytics
Automatically enabled on Vercel!

---

## 🐛 Common Deployment Issues

**Build fails on Vercel/Netlify**
- Check Node version (needs 18+)
- Verify all dependencies in package.json
- Check build logs for errors

**Routes not working (404 on refresh)**
- Ensure rewrites are configured (vercel.json/netlify.toml)
- Check SPA routing is enabled

**GitHub API errors**
- CORS is not an issue (browser makes direct calls to GitHub)
- Check token permissions
- Verify GitHub API rate limits

---

## 🚀 Performance Tips

1. **Enable Compression** - Auto on Vercel/Netlify
2. **CDN** - Auto on Vercel/Netlify
3. **Lazy Loading** - Already implemented
4. **Image Optimization** - Using SVG icons

---

## 📱 PWA Conversion (Advanced)

Want to make it installable as an app?

1. Add `manifest.json`
2. Add service worker
3. Configure in `vite.config.js`

**Guide**: https://vite-pwa-org.netlify.app/

---

## 🎉 You're Done!

Your GitHub Dashboard is now live!

**Share it:**
- Tweet about it
- Add to your portfolio
- Show clients your automation skills

**Need help?** ianotollo@gmail.com
