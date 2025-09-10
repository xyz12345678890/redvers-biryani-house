# 🚀 Deploy Your Restaurant Website to Vercel

## 📁 **Important: GitHub vs GitHub Pages**
- **GitHub** = Code storage (supports ALL file types including .tsx)
- **GitHub Pages** = Static HTML hosting only (NOT what we're using)
- **Vercel** = Smart hosting that builds your .tsx files into .html automatically

## Why Vercel?
- **FREE hosting** for small businesses
- **Made for Next.js** - perfect compatibility
- **Global CDN** - fast loading worldwide
- **Automatic deployments** - update by pushing to GitHub
- **Easy environment variables** - secure config management
- **Builds .tsx files automatically** - no manual conversion needed

## 📋 Step-by-Step Deployment:

### 1. Prepare Your Code
```bash
# Make sure everything works locally
npm run dev
# Test the build
npm run build
```

### 2. Push to GitHub (ALL Files Including .tsx)
```bash
git init
git add .
git commit -m "Initial restaurant website"
git branch -M main
git remote add origin https://github.com/yourusername/restaurant-website.git
git push -u origin main
```
**Note: GitHub will store ALL your files (.tsx, .ts, .json, etc.)**

### 3. Deploy to Vercel (Automatic Build)
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings and build .tsx files
6. Click "Deploy"

**Vercel automatically:**
- Detects your .tsx files
- Runs `npm run build`
- Converts .tsx to .html
- Serves the final website

### 4. Add Environment Variables
In Vercel dashboard → Settings → Environment Variables:

```env
# Restaurant Info
RESTAURANT_NAME=Redvers Biryani House
RESTAURANT_PHONE=(306) 408-0130
RESTAURANT_EMAIL=info@redversbiryanihouse.ca
RESTAURANT_ADDRESS=19 Broadway Street, Redvers, SK S0C 2H0

# Email (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Admin
ADMIN_PIN=1234
ADMIN_EMAIL=admin@redversbiryanihouse.ca

# Site
NEXT_PUBLIC_SITE_URL=https://your-vercel-app.vercel.app
```

### 5. Redeploy
After adding environment variables, trigger a new deployment:
- Go to Deployments tab
- Click "Redeploy" on latest deployment

## 🎯 Your Website Will Be Live At:
`https://your-project-name.vercel.app`

## 📱 Custom Domain (Optional)
1. Buy domain from Namecheap, GoDaddy, etc.
2. In Vercel → Settings → Domains
3. Add your custom domain
4. Update DNS settings as instructed

## 🔄 Automatic Updates
Every time you push to GitHub:
- Vercel automatically rebuilds
- New version goes live in ~2 minutes
- Zero downtime deployment

## 💰 Costs
- **Vercel Free Tier**: Perfect for restaurants
  - 100GB bandwidth/month
  - Unlimited static requests
  - 100 serverless function executions/day
  - Custom domains included

## 🛠️ Managing Your Live Site
- **Admin Dashboard**: `https://your-site.com/admin`
- **Update menu**: Login with PIN 1234
- **View orders**: Real-time in admin panel
- **Email confirmations**: Automatic

## 🔧 Troubleshooting
- **Build fails**: Check `npm run build` works locally
- **Environment variables**: Make sure all required vars are set
- **Email not working**: Verify Gmail app password
- **Admin not accessible**: Check ADMIN_PIN environment variable

Your restaurant website will be live and taking orders within 10 minutes! 🍛✨