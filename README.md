# Chef Aman Choudhary — Portfolio

A professional React portfolio website for Chef Aman Choudhary, Application Chef & Culinary Consultant.

## 🚀 Tech Stack

- **React 18** — UI framework
- **CSS Modules** — Scoped styling per component
- **Google Fonts** — Playfair Display + DM Sans
- No external component libraries (fully custom)

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Fixed navigation bar
│   └── Navbar.css
├── sections/
│   ├── Hero.jsx         # Landing hero section
│   ├── About.jsx        # Personal info + professional summary
│   ├── Experience.jsx   # Work history (CYK + Lufthansa)
│   ├── Skills.jsx       # Core competencies, tools, soft skills
│   ├── Services.jsx     # Service offerings
│   ├── Publications.jsx # Press & media features
│   ├── Portfolio.jsx    # Filterable project showcase
│   └── Contact.jsx      # Contact form + info
├── App.js               # Root component
├── index.js             # Entry point
└── index.css            # Global styles + CSS variables
```

## 🖥️ Getting Started

### Prerequisites
- Node.js 16+ installed

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Visit `http://localhost:3000` to see the site.

### Build for Production

```bash
npm run build
```

The `build/` folder will contain the optimized static files.

## 🎨 Customization Guide

### Colors (index.css)
Edit the CSS variables in `:root` to change the color theme:
```css
:root {
  --gold: #d4a017;        /* Primary accent */
  --bg-primary: #0f0f08;  /* Dark background */
}
```

### Updating Content
Each section is a self-contained file. To update:

- **Personal info** → `src/sections/About.jsx`
- **Work experience** → `src/sections/Experience.jsx`
- **Services** → `src/sections/Services.jsx`
- **Publications** → `src/sections/Publications.jsx`
- **Portfolio projects** → `src/sections/Portfolio.jsx`
- **Contact details** → `src/sections/Contact.jsx`

### Adding a Photo
In `src/sections/Hero.jsx`, replace the placeholder with:
```jsx
<img src="/your-photo.jpg" alt="Chef Aman Choudhary" />
```
And place `your-photo.jpg` in the `public/` folder.

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
Drag and drop the `build/` folder at netlify.com

### GitHub Pages
```bash
npm install gh-pages --save-dev
# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d build"
npm run deploy
```

## 📦 Git Setup

```bash
git init
git add .
git commit -m "Initial commit: Chef Aman portfolio"
git remote add origin https://github.com/YOUR_USERNAME/chef-aman-portfolio.git
git push -u origin main
```

## 📄 License
Personal portfolio — all rights reserved.
