# Himalayan Fusion Restaurant - Design Guidelines

## Design Approach
**Luxury Heritage Restaurant**: Drawing inspiration from high-end restaurant websites like The French Laundry, Eleven Madison Park, and premium hospitality brands. The design celebrates Himalayan culture with modern sophistication, warm storytelling, and subtle opulence.

## Color Palette (Deep Ivory Theme - Light Mode Only)

- **Primary Background**: Deep Ivory #F6F1E7
- **Heading Text**: Everest Slate #232A34
- **Body Text**: Himalayan Charcoal #5A5F63
- **Luxury Accent**: Royal Saffron Gold #D4A449
- **Warm Accent**: Copper Brown #8C5E3C
- **Soft Neutral**: Cloudy Mist Grey #E8E6E2
- **Highlight**: Warm Terracotta #C57C56

## Typography

**Headings**: Playfair Display or Cinzel (serif, elegant)
- H1: 48-64px (mobile: 36-42px)
- H2: 36-48px (mobile: 28-32px)
- H3: 24-32px (mobile: 20-24px)

**Body**: Poppins or Inter (sans-serif, clean)
- Body: 16-18px, line-height 1.7
- Small: 14px
- Captions: 12-13px

Use font-display: swap for performance.

## Layout System

**Spacing**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm
**Container**: max-w-7xl centered with px-4 md:px-8 lg:px-12
**Sections**: py-16 md:py-24 lg:py-32 for vertical breathing room

## UI Components

**Corners**: 12-16px border radius for cards, buttons, inputs
**Shadows**: Very soft, subtle (shadow-sm, shadow-md)
**Borders**: 1-2px with gold accents (#D4A449) for premium sections
**Glassmorphism**: Light translucent cards (bg-white/80 backdrop-blur-md) for overlays

**Buttons**:
- Primary: Royal Saffron Gold background, Everest Slate text, 12px radius
- Secondary: Outlined with Copper Brown, transparent background
- Buttons on images: Blurred background (backdrop-blur-md bg-white/20)

**Cards**:
- Menu items: Soft white cards with subtle shadow, gold accent borders
- Job listings: Clean cards with status badges, hover lift effect
- Blog posts: Image + text overlay with glassmorphism

## Page-Specific Designs

### Home Page
- **Hero**: Full-width banner (80vh) with restaurant interior/food image, overlay gradient, centered headline "Experience Himalayan Fusion", reservation CTA with blurred background
- **Highlights Section**: 3-column grid (stacked mobile) - Our Story, Signature Dishes, Events
- **Featured Menu Preview**: Masonry-style image gallery showing signature dishes
- **Reservation CTA**: Full-width banner with warm terracotta background
- **Testimonials**: Carousel with customer photos (if available) or elegant quote cards

### About Page
- **Hero**: Medium banner (60vh) with team/restaurant story image
- **Story Section**: 2-column layout - long-form text + atmospheric image
- **Mission/Vision**: Side-by-side cards with gold accent borders
- **Team Section**: 3-4 column grid with headshots, names, roles (Chef, Manager, etc.)

### Menu & Bar Pages
- **Hero**: Food/drink photography banner (50vh)
- **Category Tabs**: Sticky navigation (Starters, Mains, Desserts, Kids for Menu; Cocktails, Whiskey, Wine for Bar)
- **Item Cards**: Grid layout (2-3 columns desktop, 1 mobile)
  - Item name in Playfair Display
  - 2-3 line gourmet description
  - Price in gold
  - Optional image thumbnail
- **Signature Cocktails**: Larger feature cards with origin stories, tasting notes

### Gallery Page
- **Masonry Grid**: next/image optimized, 3-4 columns desktop, 2 tablet, 1 mobile
- **Categories**: Filter by Food, Interior, Events, Team
- **Lightbox**: Click to expand with navigation

### Events Page
- **Hero**: Live music/event banner
- **Events Calendar**: Card-based timeline layout
- **Event Cards**: Image, date badge, title, description, RSVP button

### Careers Page
- **Hero**: Team culture image (40vh)
- **Search/Filter Bar**: Sticky, includes department and job type filters
- **Job Cards**: 
  - Title, location, job type badge, posted date
  - Truncated description with "Read More"
  - Apply button (opens modal)
- **Admin Mode Badge**: Fixed top-right when unlocked, "Admin Mode On" in gold
- **Admin Controls**: Floating action button for Add Job, inline Edit/Delete/Toggle on cards
- **Apply Modal**: Full-screen or centered, form fields (name, email, resume upload simulation, cover letter)

### Blog Pages
- **Blog Index**: Featured post hero + grid of post cards (2-3 columns)
- **Post Cards**: Image, category badge, title, excerpt, read time, author
- **Single Post**: 
  - Hero image (60vh)
  - Max-width prose container (65ch)
  - Large serif headings, generous line-height
  - Pull quotes in gold
  - Related posts footer

### Contact Page
- **2-Column Layout**: Contact form (left) + Info/Map (right)
- **Form**: Name, Email, Phone, Message with validation styling
- **Info Card**: Address, phone, email, opening hours with icons
- **Map**: Embedded static map or placeholder

### Reservations Page
- **Hero**: Elegant dining room image
- **Reservation Form**: Centered, wide card with date/time picker, party size, special requests
- **Opening Hours**: Prominent display with gold accents
- **Private Dining Section**: Separate card with inquiry CTA

## Navigation

**Desktop**: Horizontal menu, logo left, nav items center/right, reservation button in gold
**Mobile**: Hamburger menu, slide-in drawer with gold accent border
**Sticky Header**: On scroll with subtle shadow, Deep Ivory background

## Footer

**Multi-Column Layout**:
- Column 1: Logo, tagline, social icons
- Column 2: Quick Links (Menu, Bar, Events, Gallery)
- Column 3: Contact Info (address, phone, email)
- Column 4: Opening Hours
**Bottom Bar**: Copyright, Privacy Policy, Terms
**Newsletter Signup**: Email input with gold submit button

## Images

**Hero Images Required**:
- Home: Restaurant interior or signature dish plating (full-width, 80vh)
- About: Team or kitchen atmosphere (60vh)
- Menu: Beautifully plated Himalayan fusion dish (50vh)
- Bar: Cocktail photography or bar ambiance (50vh)
- Events: Live music or event space (50vh)
- Gallery: Multiple food, interior, and ambiance photos
- Careers: Team culture or kitchen teamwork (40vh)
- Blog Posts: Related food/culture imagery per post

**Image Treatment**: Subtle overlays (dark gradient for text readability), next/image optimization with WebP/AVIF, lazy loading below fold

## Animations

**Minimal & Purposeful**:
- Smooth page transitions (fade-in)
- Card hover: Subtle lift (translateY -2px) + shadow increase
- Button hover: Brightness adjustment, no color change
- Hero parallax: Optional subtle scroll effect
- Scroll reveals: Fade-up for section entrances (use sparingly)

## Accessibility

- Semantic HTML5 (header, nav, main, section, article, footer)
- WCAG AA contrast ratios (all text readable on Deep Ivory background)
- Keyboard navigation with visible focus states (gold outline)
- Skip-to-content link
- Aria-labels for icons and interactive elements
- Alt text for all images describing food, ambiance, or team

## Content Tone

Warm, premium, storytelling-driven. Emphasize Himalayan heritage, fusion innovation, and luxury dining experience. Use sensory descriptions for food/drinks, emotional narratives for About/Blog content.