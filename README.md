# DARYX Tech Inc. Website

Professional website for DARYX Tech Inc. - Energy Intelligence ecosystem.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite3
- **Hosting:** GoDaddy (static export compatible)

## Project Structure

```
/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── contact/       # Contact form API
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── products/          # Products page
│   ├── tokenomics/        # Tokenomics page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Navbar.tsx         # Navigation bar
│   ├── Footer.tsx         # Footer component
│   └── ContactForm.tsx    # Contact form component
├── lib/                   # Utilities
│   └── database.ts        # Database connection
├── public/                # Static assets
│   ├── daryx_logo.png
│   ├── darian_photo.png
│   ├── gagana_photo.png
│   └── choying_photo.png
└── data/                  # Database files (gitignored)
    └── daryx.db
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Start Production Server**
   ```bash
   npm start
   ```

## Pages

### Home Page (`/`)
- Hero section with logo and tagline
- Product overview
- Statistics display
- Call-to-action sections

### Products Page (`/products`)
- PawsomeBond (Flagship - Prototype Ready)
- BondPulse (In Development)
- FamilyBond (In Development)
- Gaming titles (Energy Crush, Emotional Arena)

### Tokenomics Page (`/tokenomics`)
- DC (Duranium Credits) utility token information
- DX (Duranium X) premium token information
- Distribution charts and comparison tables

### About Page (`/about`)
- Company mission
- Team member bios with photos
- Company information

### Contact Page (`/contact`)
- Contact form with validation
- Contact information
- Company locations

## Brand Colors

- **Dark Background:** `#0d1117`
- **Dark Card:** `#161b22`
- **Cyan (Primary):** `#00d4ff`
- **Purple (Secondary):** `#a855f7`
- **White Text:** `#ffffff`
- **Light Text:** `#c9d1d9`
- **Green (Success):** `#22c55e`

## Tagline

"Quantum Leap Into Tomorrow's Data Frontier"

## Database

The contact form submissions are stored in a SQLite database located at `data/daryx.db`. The database is automatically initialized on first API request.

### Contact Submissions Table

```sql
CREATE TABLE contact_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL
);
```

## Deployment Options

### Option 1: Static Export (GoDaddy Static Hosting)

For static hosting like GoDaddy, you'll need to modify the contact form to use a service like Formspree or EmailJS since API routes won't work.

1. Build the project:
   ```bash
   npm run build
   ```

2. The `out` directory contains static files ready for upload.

3. Upload the contents of the `out` directory to your GoDaddy hosting via FTP or file manager.

4. Ensure images are optimized before upload.

5. Test the site on mobile devices - the site is fully responsive.

**Note:** For static hosting, replace the contact form API with a service like Formspree (free tier available) or update the ContactForm component to use email services directly.

### Option 2: Node.js Hosting (Vercel, Netlify, etc.)

For hosting with Node.js support (recommended for full functionality):

1. Deploy to Vercel (recommended):
   ```bash
   npm install -g vercel
   vercel
   ```

2. Or deploy to any Node.js hosting that supports Next.js.

3. The database will be created automatically on first contact form submission.

4. For production, consider using a managed database service (PostgreSQL, MySQL) instead of SQLite for better scalability.

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with Tailwind CSS
- ✅ Contact form with backend validation
- ✅ SQLite database for contact submissions
- ✅ All required pages implemented
- ✅ Brand colors and styling as specified
- ✅ Team photos and bios
- ✅ Tokenomics charts and information
- ✅ Product details with status badges
- ✅ Professional navigation and footer

## Contact Information

- **CEO:** Fnu AbdulSattar (Darian Phoenix)
- **Email:** Darian@daryxtech.com
- **Phone:** +1 909-512-2571
- **Locations:** California, USA / Dubai, UAE
- **Website:** www.daryxtech.com

## License

Copyright © 2025 DARYX Tech Inc. All rights reserved.

