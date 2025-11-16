# Himalayan Fusion Restaurant & Banquet Website

## Project Overview
Premium, SEO-optimized website for Himalayan Fusion Restaurant & Banquet in Samakhusi, Kathmandu, Nepal.

## Design Theme
- **Primary Color**: Royal Saffron Gold (#D4A449)
- **Navbar Background**: Deep Ivory (#F5F0E0)
- **Site Background**: Light Ivory (#F6F1E7)
- **Headings**: Deep Navy (#232A34)
- **Responsive**: 320px–1920px+ viewports with progressive breakpoint scaling

## Contact Information
- **Owner Email**: shusilchy2024@gmail.com
- **Restaurant Phone**: +977-01-4974440
- **Address**: Samakhusi, Kathmandu 44600, Nepal
- **Website Email**: info@himalayanfusion.com

## Email Integration (Resend)

### Setup
The website uses **Resend** for email notifications from contact and reservation forms.

- **Service**: Resend (https://resend.com)
- **API Key**: Stored in environment variable `RESEND_API_KEY`
- **Owner Email**: All form submissions are sent to `shusilchy2024@gmail.com`

### Email Endpoints

#### 1. Contact Form (`/api/contact`)
Sends contact inquiries to the owner.

**Fields:**
- name (required)
- email (required)
- phone (optional)
- subject (optional)
- message (required)

#### 2. Reservation Form (`/api/reservations`)
Sends reservation requests to the owner.

**Fields:**
- name (required)
- email (required)
- phone (required)
- date (required)
- time (required)
- guests (required)
- specialRequests (optional)

### Email Templates
Both endpoints send formatted HTML emails with all form data to the owner's email address (shusilchy2024@gmail.com).

### Free Tier Limits
- **3,000 emails/month** on Resend free tier
- Sufficient for restaurant website contact/reservation forms

## Key Features
- 11 fully responsive pages
- Professional food photography for all menu items (34 dishes)
- Unique cocktail images for signature drinks
- Authentic testimonials with profile images
- Frontend-only Careers CRUD system (localStorage)
- SEO-optimized content
- Mobile-first responsive design

## Pages
1. Home
2. About
3. Menu (5 tabs: Starters, Main Courses, Desserts, Drinks, Kids Menu)
4. Events
5. Gallery
6. Careers (with admin mode)
7. Blog
8. Contact
9. Reservations
10. Blog Post (dynamic)
11. 404 Not Found

## Career System
- **Admin Password**: admin123
- **Storage**: localStorage (STORAGE_KEY: 'himalayan_fusion_jobs')
- **Job Listings**: Head Chef (NPR 45,000/month), Bartender (NPR 56,000/month)

## Social Media Links
- **Facebook**: https://www.facebook.com/p/The-Himalayan-Fusion-Restro-100095686595086/
- **Instagram**: https://www.instagram.com/explore/locations/829132639/himalayan-fusion-restro-and-bar/
- **TripAdvisor**: https://www.tripadvisor.com/Restaurant_Review-g8455211-d21291119-Reviews-Himalayan_Fusion_Restaurant_And_Bar-New_Lynn_North_Island.html

## Tech Stack
- **Frontend**: React, TypeScript, Vite, TailwindCSS, Shadcn UI
- **Backend**: Express, Node.js
- **Email**: Resend API
- **State Management**: TanStack Query, React Hook Form
- **Routing**: Wouter
- **Icons**: Lucide React, React Icons

## Environment Variables
- `RESEND_API_KEY`: Resend email API key
- `RESEND_API_KEY`: Already configured
- `SESSION_SECRET`: Session management

## Development
```bash
npm run dev  # Starts Express + Vite dev servers on port 5000
```

## Important Notes
- Email integration uses Resend API, not the Replit connector (user dismissed integration flow)
- All emails go to shusilchy2024@gmail.com
- Career listings stored in browser localStorage - users may need to clear cache to see updated job salaries
