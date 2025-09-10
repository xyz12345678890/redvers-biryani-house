# 🚀 Production Setup Guide - Redvers Biryani House

## 📋 Quick Setup Checklist

### 1. Database Setup (Supabase - Recommended)

1. **Create Supabase Account**: Go to [supabase.com](https://supabase.com)
2. **Create New Project**: Click "New Project"
3. **Run Database Schema**: 
   - Go to SQL Editor in Supabase dashboard
   - Copy and paste the entire content from `sql/schema.sql`
   - Click "Run" to create all tables
4. **Get API Keys**:
   - Go to Settings → API
   - Copy `Project URL` and `anon public` key
   - Copy `service_role` key (keep this secret!)

### 2. Email Setup (Choose One)

#### Option A: Resend (Recommended - Easy Setup)
1. Go to [resend.com](https://resend.com)
2. Create account and verify domain
3. Get API key from dashboard

#### Option B: Gmail/SMTP
1. Enable 2-factor authentication on Gmail
2. Generate App Password: Google Account → Security → App Passwords
3. Use your Gmail and app password

### 3. Environment Variables

1. **Copy `.env.example` to `.env.local`**
2. **Fill in your values**:

```env
# Database (Supabase)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Email (Resend)
RESEND_API_KEY=re_your_api_key_here

# Restaurant Info
RESTAURANT_NAME="Redvers Biryani House"
RESTAURANT_PHONE="(306) 408-0130"
RESTAURANT_EMAIL="info@redversbiryanihouse.ca"
RESTAURANT_ADDRESS="19 Broadway Street, Redvers, SK S0C 2H0"

# Admin
ADMIN_PIN=1234
ADMIN_EMAIL=admin@redversbiryanihouse.ca

# Site
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 4. Install Dependencies

```bash
npm install @supabase/supabase-js resend nodemailer
npm install --save-dev @types/nodemailer
```

### 5. Test Everything

1. **Start development**: `npm run dev`
2. **Test menu loading**: Visit `/menu`
3. **Test order placement**: Add items to cart and place order
4. **Test reservations**: Make a reservation at `/reserve`
5. **Check admin panel**: Visit `/admin` (PIN: 1234)
6. **Verify emails**: Check if confirmation emails are sent

## 🎯 Features Included

### ✅ **Database Integration**
- **Supabase** with full schema
- **Menu items** with categories, pricing, images
- **Orders** with status tracking
- **Reservations** with confirmation system
- **Row Level Security** enabled

### ✅ **Email System**
- **Order confirmations** to customers
- **Reservation confirmations** to customers  
- **Admin notifications** for new orders/reservations
- **Beautiful HTML templates** with branding
- **Multiple email providers** supported

### ✅ **Admin Dashboard**
- **Menu management**: Add/edit/delete items and prices
- **Order tracking**: View and update order status
- **Reservation management**: Confirm/cancel reservations
- **Real-time updates** from database

### ✅ **Customer Features**
- **Online ordering** with cart system
- **Table reservations** with email confirmation
- **Menu browsing** with filters and search
- **AI chat assistant** for recommendations
- **Mobile responsive** design

## 🔧 Easy Management

### Adding Menu Items
1. Go to `/admin` → Menu Management
2. Click "Add Item"
3. Fill in details and pricing
4. Upload image URL
5. Save - instantly available on website

### Managing Orders
1. New orders appear in admin dashboard
2. Update status: New → Confirmed → Preparing → Ready → Completed
3. Customers get email updates automatically

### Managing Reservations
1. View all reservations in admin panel
2. Confirm or cancel reservations
3. Customers get automatic email confirmations

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Netlify
1. Build: `npm run build`
2. Deploy `out` folder
3. Add environment variables

## 📞 Support

- **Database issues**: Check Supabase dashboard logs
- **Email issues**: Verify API keys and domain setup
- **Menu not loading**: Check database connection
- **Orders not saving**: Verify Supabase permissions

## 🎨 Customization

- **Colors**: Edit `tailwind.config.ts`
- **Logo**: Replace files in `/public/`
- **Restaurant info**: Update environment variables
- **Menu items**: Use admin dashboard or database directly

---

**Your restaurant website is now production-ready!** 🎉

Just connect your database and email service, and you're ready to take orders and reservations online.