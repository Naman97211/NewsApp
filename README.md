# 📰 BuzzBreif News App

**News that stings!** - A modern, responsive React news application with dark/light mode, search functionality, and bookmark system.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd your-repo-name
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - The app will automatically reload when you make changes

## 📱 App Features

### Core Functionality
- **📰 News Categories**: Browse 7 different news categories
  - General News (Home)
  - Sports
  - Business
  - Entertainment
  - Health
  - Science
  - Technology

- **🔍 Search**: Search for specific news articles
- **❤️ Bookmarks**: Save articles for later reading
- **🌙 Dark/Light Mode**: Toggle between themes
- **📱 Responsive Design**: Works on all devices
- **⚡ Fast Loading**: Optimized performance

### Navigation
- **Home**: Latest general news
- **Categories**: Use navbar to switch between news categories
- **Search**: Click search icon and enter keywords
- **Bookmarks**: Access saved articles
- **Theme Toggle**: Switch between dark and light modes

## 🛠 Available Scripts

### Development
```bash
npm start          # Start development server (localhost:3000)
npm test           # Run test suite
npm run build      # Build for production
npm run eject      # Eject from Create React App (one-way operation)
```

### Deployment
```bash
npm run deploy     # Deploy to GitHub Pages
```

## 📁 Project Structure

```
NewsApp/
├── public/
│   ├── data/              # Static JSON news data
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── News.js
│   │   ├── NewsItem.js
│   │   ├── SearchNews.js
│   │   ├── Bookmarks.js
│   │   ├── Footer.js
│   │   └── Spinner.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## 🎯 How to Use

### Basic Navigation
1. **Browse News**: Click on category tabs in the navbar
2. **Read Articles**: Click "Read More" on any news card
3. **Search**: Use the search bar to find specific topics
4. **Bookmark**: Click the heart icon to save articles
5. **Theme**: Toggle dark/light mode with the theme button

### Bookmarking System
- Click the ❤️ icon on any news article to bookmark it
- Access bookmarks from the navbar
- Remove bookmarks by clicking the ❤️ icon again

### Search Functionality
- Click the search icon in the navbar
- Enter keywords related to news topics
- Browse search results with the same interface

## 🚀 Deployment

The app is configured for multiple deployment platforms with detailed step-by-step instructions:

### 🔥 Vercel Deployment (Recommended)

**Method 1: Using Vercel CLI (Fastest)**
1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from project directory:
   ```bash
   vercel
   ```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? **Select your account**
   - Link to existing project? **N**
   - Project name? **Press Enter** (uses folder name)
   - Directory? **Press Enter** (current directory)

5. Your app will be deployed! Vercel will provide the live URL.

**Method 2: Using Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "New Project"
3. Import your repository
4. Configure project:
   - **Framework Preset**: Create React App
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
   - **Install Command**: `npm install`
5. Click "Deploy"
6. Your app will be live in minutes!

**Automatic Deployments**: Once connected, Vercel automatically deploys on every push to main branch.

### 📄 GitHub Pages Deployment

**Method 1: Automatic with GitHub Actions (Recommended)**
1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. Go to your repository settings
3. Navigate to **Pages** section
4. Under **Source**, select "GitHub Actions"
5. The workflow will automatically deploy your app
6. Your app will be available at: `https://yourusername.github.io/your-repo-name`

**Method 2: Manual Deployment**
1. Install gh-pages (if not already installed):
   ```bash
   npm install --save-dev gh-pages
   ```

2. Update `package.json` homepage (replace with your details):
   ```json
   "homepage": "https://yourusername.github.io/your-repo-name"
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

4. Enable GitHub Pages:
   - Go to repository **Settings** → **Pages**
   - Select **gh-pages** branch as source
   - Your app will be live at the homepage URL

### 🌐 Netlify Deployment
1. Go to [netlify.com](https://netlify.com) and login
2. Click "New site from Git"
3. Connect your repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
5. Click "Deploy site"
6. Netlify will provide a custom URL (you can change it later)

### ⚡ Quick Deployment Checklist

**Before deploying, ensure:**
- ✅ All dependencies are in `package.json`
- ✅ Build command works locally: `npm run build`
- ✅ No hardcoded localhost URLs
- ✅ Environment variables are set (if using live API)
- ✅ Homepage URL is correct in `package.json`

**Post-deployment verification:**
- ✅ All routes work (refresh any page)
- ✅ Dark/light mode toggle works
- ✅ Search functionality works
- ✅ Bookmarks save and load
- ✅ Responsive design on mobile

## 🔧 Configuration

### API Configuration
The app currently uses static JSON data. To use live news:
1. Get an API key from [NewsAPI](https://newsapi.org/)
2. Create a `.env` file in the root directory
3. Add: `REACT_APP_NEWS_API_KEY=your_api_key_here`
4. Uncomment the API key line in `App.js`

### Environment Variables for Deployment
**For Vercel:**
- Go to Project Settings → Environment Variables
- Add: `REACT_APP_NEWS_API_KEY` with your API key

**For Netlify:**
- Go to Site Settings → Environment Variables
- Add: `REACT_APP_NEWS_API_KEY` with your API key

**For GitHub Pages:**
- Add secrets in Repository Settings → Secrets and Variables → Actions
- Add: `REACT_APP_NEWS_API_KEY` with your API key

### Theme Customization
- Themes are stored in localStorage
- Modify `App.css` for custom styling
- Dark/light mode settings persist across sessions

## 🛠 Technologies Used

- **React 19.1.1** - Frontend framework
- **React Router DOM** - Client-side routing
- **Bootstrap 5** - UI components and styling
- **React Infinite Scroll** - Infinite scrolling
- **React Top Loading Bar** - Loading indicators

## 👨💻 Author

**NAMAN**

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify Node.js version compatibility
4. Clear browser cache and localStorage

---

**Made with ❤️ by NAMAN**