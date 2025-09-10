# Redvers Biryani House - AI-Powered Restaurant Website

A modern, full-featured Indian restaurant website built with Next.js 13, featuring AI-powered chat assistance, online ordering, reservations, and a complete admin dashboard specializing in authentic biryani and Indian cuisine.

## 🚀 Features

### Customer Features
- **AI Concierge Chat**: Voice-enabled chat assistant for biryani recommendations and Indian cuisine questions
- **Online Ordering**: Full cart system with customization options
- **Table Reservations**: Easy booking system with confirmation
- **Dynamic Menu**: Searchable Indian menu with dietary filters (vegetarian, vegan, spicy levels)
- **Daily Specials & Events**: Promotional content management
- **Responsive Design**: Mobile-first design that works on all devices

### Admin Features
- **Menu Management**: Full CRUD operations for menu items and categories
- **Order Management**: Real-time order tracking and status updates
- **Data Import/Export**: JSON-based backup and restoration
- **Toggle Visibility**: Hide/show menu items and categories
- **Live Preview**: See changes immediately

### Technical Features
- **Next.js 13** with App Router
- **Tailwind CSS** + **shadcn/ui** components
- **Zustand** state management
- **Voice Search** using Web Speech API
- **Local Storage** persistence
- **TypeScript** throughout

## 🛠️ Tech Stack

- **Framework**: Next.js 13 (App Router)
- **UI**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Voice**: Web Speech API
- **Data Storage**: LocalStorage with JSON import/export

## 📦 Installation

1. **Clone and Install**
```bash
git clone <repository-url>
cd redvers-restaurant
npm install
```

2. **Set Environment Variables**
Create a `.env.local` file:
```env
OPENAI_API_KEY=your_openai_api_key_here
SITE_NAME="Redvers Tap 'n Grill"
SITE_NAME="Redvers Biryani House"
RESTAURANT_PHONE="+1 (306) 555-1234"
RESTAURANT_ADDRESS="123 Main Street, Redvers, Saskatchewan - Authentic Indian Cuisine"
BUSINESS_HOURS_JSON='[{"day":"Mon","open":"10:00","close":"22:00"}, {"day":"Tue","open":"10:00","close":"22:00"}, {"day":"Wed","open":"10:00","close":"22:00"}, {"day":"Thu","open":"10:00","close":"22:00"}, {"day":"Fri","open":"10:00","close":"23:00"}, {"day":"Sat","open":"10:00","close":"23:00"}, {"day":"Sun","open":"11:00","close":"21:00"}]'
RESERVATION_EMAIL_TO="reservations@redverstapngrill.ca"
```

3. **Run Development Server**
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 🏗️ Project Structure

```
├── app/                    # Next.js 13 app directory
│   ├── page.tsx           # Homepage
│   ├── menu/              # Menu page
│   ├── order/             # Cart & checkout
│   ├── reserve/           # Reservations
│   ├── specials/          # Daily specials
│   ├── about/             # About page
│   ├── admin/             # Admin dashboard
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   ├── header.tsx         # Navigation header
│   ├── footer.tsx         # Footer
│   ├── ai-chat.tsx        # AI chat widget
│   ├── menu-card.tsx      # Menu item display
│   └── ui/               # shadcn/ui components
├── lib/                   # Utilities and helpers
│   ├── store.tsx          # Zustand store
│   └── data.ts           # Data management
├── types/                 # TypeScript definitions
│   └── index.ts          # All type definitions
└── data/                  # Seed data
    └── seed.json         # Initial menu & category data
```

## 🔧 Admin Dashboard

Access the admin dashboard at `/admin` with PIN: `1234` (demo)

### Admin Features:
- **Menu Management**: Add, edit, delete menu items
- **Availability Toggle**: Mark items as available/out of stock
- **Order Tracking**: View and update order statuses
- **Data Export/Import**: Backup and restore data via JSON
- **Category Management**: Organize menu categories

### Default Categories:
- Quick Bites
- Pizzas  
- Wraps & Burgers
- Salads
- Indian Favourites
- Breakfast
- Drinks
- Desserts

## 🎨 Customization

### Colors & Branding
The app uses a red-based color scheme. Update colors in `tailwind.config.ts`:

```javascript
colors: {
  primary: 'hsl(var(--primary))',    // Main brand color
  secondary: 'hsl(var(--secondary))', // Secondary accents
  // ... other color definitions
}
```

### Menu Data
Initial menu items are in `data/seed.json`. The admin dashboard allows full menu customization, or you can directly edit this file.

### Restaurant Information
Update restaurant details in:
- Environment variables (`.env.local`)
- Footer component (`components/footer.tsx`)
- About page (`app/about/page.tsx`)

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Netlify
1. Build the application: `npm run build`
2. Deploy the `out` folder to Netlify
3. Set environment variables in Netlify dashboard

### Other Platforms
The app is built as a static site and can be deployed to any static hosting provider.

## 🤖 AI Features

The AI chat assistant can help with:
- Menu recommendations based on preferences
- Dietary restriction queries (vegan, vegetarian, spicy)
- Restaurant information (hours, location)
- Custom meal building
- Popular dish suggestions

### Expanding AI Capabilities
To add more AI features:
1. Extend the `simulateAIResponse` function in `components/ai-chat.tsx`
2. Add new quick chips for common queries
3. Implement actual OpenAI API integration for production

## 📱 Mobile Features

- **Voice Search**: Tap microphone to search by voice
- **Touch-Optimized**: All interactions work great on mobile
- **Responsive Design**: Adapts to all screen sizes
- **Fast Loading**: Optimized for mobile networks

## 🔐 Security Notes

For production deployment:
- Replace the simple PIN authentication with proper user authentication
- Add input validation and sanitization
- Implement rate limiting for API endpoints
- Use environment variables for all sensitive configuration
- Enable HTTPS and security headers

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support:
- Email: support@redverstapngrill.ca
- Phone: (306) 555-1234
- Visit us: 123 Main Street, Redvers, SK

---

Built with ❤️ for the Redvers community