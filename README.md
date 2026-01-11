# GitHub Activity Dashboard

A full-featured web dashboard to monitor and manage your GitHub activity and daily contribution automation.

Built by **IOM Techs** | [GitHub](https://github.com/IanOtollo)

## 🚀 Features

### Dashboard
- **Real-time Statistics**: View repositories, followers, following, and recent activity
- **Contribution Graph**: Visual representation of your GitHub activity over the past year
- **Recent Activity Feed**: See your latest pushes, pull requests, stars, and more
- **Top Repositories**: Quick access to your most recently updated repos

### Automation Control
- **Toggle Automation**: Enable/disable daily auto-commits with one click
- **Manual Trigger**: Run automation on-demand
- **Status Monitoring**: See when automation last ran and next scheduled time
- **Smart Logic**: Only commits if you haven't made any contributions that day

### Settings
- **Customize Commit Messages**: Add/remove commit messages for natural-looking commits
- **Adjust Frequency**: Set min/max commits per day (3-20 range)
- **Schedule Control**: Set your preferred time and timezone
- **Repository Selection**: Choose which repo to use for automation

## 📋 Prerequisites

- Node.js 18+ and npm
- GitHub Personal Access Token with scopes:
  - `repo` - Full control of repositories
  - `workflow` - Update GitHub Actions workflows
  - `user` - Read user profile data

## 🛠 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/IanOtollo/github-dashboard.git
cd github-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 🔐 Getting Your GitHub Token

1. Go to [GitHub Settings → Developer Settings → Personal Access Tokens](https://github.com/settings/tokens/new)
2. Click "Generate new token (classic)"
3. Give it a name: "GitHub Dashboard"
4. Select scopes:
   - ✅ `repo` (all sub-options)
   - ✅ `workflow`
   - ✅ `user` (read:user)
5. Generate and copy your token
6. **Save it securely** - you won't see it again!

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm run build
```

Then:
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy (auto-detects Vite config)

### Deploy to Netlify

```bash
npm run build
```

Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### Deploy to Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

## 📱 Usage

### First Time Setup

1. Open the dashboard
2. Enter your GitHub username (e.g., `IanOtollo`)
3. Paste your Personal Access Token
4. Click "Connect to GitHub"

### Managing Automation

1. **Enable/Disable**: Toggle automation on the dashboard
2. **Run Manually**: Click "Run Now" to trigger immediately
3. **Customize**: Go to Settings to adjust commit messages and schedule

### Settings Configuration

- **Repository Name**: Default is `daily-contributions`
- **Commit Range**: 3-8 commits per day (adjustable)
- **Schedule**: Default 10:30 PM EAT (customizable)
- **Messages**: Pre-loaded with realistic commit messages

## 🏗 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 📁 Project Structure

```
github-dashboard/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── StatsCard.jsx
│   │   ├── ContributionGraph.jsx
│   │   ├── RecentActivity.jsx
│   │   ├── RepositoryList.jsx
│   │   └── WorkflowControl.jsx
│   ├── pages/              # Page components
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   └── Settings.jsx
│   ├── services/           # API services
│   │   └── github.js
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🔒 Security

- **Token Storage**: Stored locally in browser (never sent to any server except GitHub)
- **No Backend**: Direct GitHub API calls from browser
- **HTTPS Only**: Always use HTTPS in production
- **Token Scopes**: Minimal required permissions

## 🎨 Customization

### Change Theme Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      accent: '#your-color',
    }
  }
}
```

### Modify Automation Logic

Edit `src/components/WorkflowControl.jsx` to change automation behavior.

## 🐛 Troubleshooting

**Login fails with 401**
- Check your token has correct scopes
- Ensure token hasn't expired
- Verify username is correct

**Automation doesn't run**
- Check GitHub Actions is enabled in your repo
- Verify workflow file exists in `.github/workflows/`
- Check workflow permissions in repo settings

**Charts not showing**
- Clear browser cache
- Check console for errors
- Ensure GitHub API calls are succeeding

## 📝 License

MIT License - Free to use and modify

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 💬 Support

For issues or questions:
- GitHub Issues: [Create an issue](https://github.com/IanOtollo/github-dashboard/issues)
- Email: ianotollo@gmail.com

## 🙏 Credits

Built with ❤️ by **IOM Techs**
- Property Management Systems
- Business Automation Solutions
- Custom Web Applications

---

**Star ⭐ this repo if you find it useful!**
