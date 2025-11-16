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

## Form Submissions (File-Based Storage)

### Overview
Contact, reservation, and job application submissions are saved to the server as JSON files.

- **Storage Location**: `/submissions/` directory
- **Contact Forms**: `contact_[timestamp].json`
- **Reservation Forms**: `reservation_[timestamp].json`
- **Job Applications**: `application_[timestamp].json`
- **Resume Files**: `/submissions/resumes/resume_[timestamp].pdf|doc|docx`

### Form Endpoints

#### 1. Contact Form (`/api/contact`)
Saves contact inquiries to file.

**Fields:**
- name (required)
- email (required)
- phone (optional)
- subject (optional)
- message (required)

**Saved to**: `/submissions/contact_YYYY-MM-DDTHH-MM-SS-MSSZ.json`

#### 2. Reservation Form (`/api/reservations`)
Saves reservation requests to file.

**Fields:**
- name (required)
- email (required)
- phone (required)
- date (required)
- time (required)
- guests (required)
- specialRequests (optional)

**Saved to**: `/submissions/reservation_YYYY-MM-DDTHH-MM-SS-MSSZ.json`

#### 3. Job Application Form (`/api/applications`)
Saves job applications with resume file uploads.

**Fields:**
- name (required)
- email (required)
- phone (required)
- jobTitle (required)
- resume (required - PDF, DOC, or DOCX file, max 10MB)
- coverLetter (optional)

**Saved to**: 
- Application data: `/submissions/application_YYYY-MM-DDTHH-MM-SS-MSSZ.json`
- Resume file: `/submissions/resumes/resume_YYYY-MM-DDTHH-MM-SS-MSSZ.{pdf|doc|docx}`

### How to View Submissions
1. Navigate to the `/submissions/` folder in the file tree
2. Each JSON file contains one form submission with timestamp and all field data
3. Resume files are stored in `/submissions/resumes/` subdirectory
4. Submissions are organized chronologically by filename

### Note on Email Delivery
Currently, form submissions are saved locally. To enable email notifications to `robotbylard@gmail.com`, domain verification in Resend is required, or you can set up Gmail SMTP.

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
- **Job Listings Storage**: localStorage (STORAGE_KEY: 'himalayan_fusion_jobs')
- **Job Applications**: Saved to server files with resume uploads
- **Current Openings**: Head Chef (NPR 45,000/month), Bartender (NPR 56,000/month)

### Job Application System
- Users can apply directly through the website
- Applications include: name, email, phone, resume (file), cover letter
- Resume files accepted: PDF, DOC, DOCX (max 10MB)
- All applications saved to `/submissions/` directory
- Resume files stored in `/submissions/resumes/` subdirectory

## Social Media Links
- **Facebook**: https://www.facebook.com/p/The-Himalayan-Fusion-Restro-100095686595086/
- **Instagram**: https://www.instagram.com/explore/locations/829132639/himalayan-fusion-restro-and-bar/
- **TripAdvisor**: https://www.tripadvisor.com/Restaurant_Review-g8455211-d21291119-Reviews-Himalayan_Fusion_Restaurant_And_Bar-New_Lynn_North_Island.html

## Tech Stack
- **Frontend**: React, TypeScript, Vite, TailwindCSS, Shadcn UI
- **Backend**: Express, Node.js, Multer (file uploads)
- **Email**: Resend API
- **State Management**: TanStack Query, React Hook Form
- **Routing**: Wouter
- **Icons**: Lucide React, React Icons
- **File Upload**: Multer middleware for resume uploads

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
