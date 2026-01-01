# Quick Start Guide

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Viewing Contact Form Submissions

To view contact form submissions stored in the database:

```bash
npx tsx scripts/view-contacts.ts
```

Or if you have tsx installed globally:
```bash
tsx scripts/view-contacts.ts
```

## Building for Production

```bash
npm run build
npm start
```

## Project Features

✅ **Home Page** - Hero section, product overview, statistics  
✅ **Products Page** - All products with detailed information  
✅ **Tokenomics Page** - DC and DX token information with charts  
✅ **About Page** - Mission, team bios, and photos  
✅ **Contact Page** - Contact form with backend validation and database storage  
✅ **Responsive Design** - Works on all devices  
✅ **Modern UI** - Tailwind CSS with brand colors  
✅ **Backend API** - Contact form submissions stored in SQLite database  

## Notes

- The database is automatically created on first contact form submission
- Database file location: `data/daryx.db`
- All images are in the `public/` folder
- For GoDaddy static hosting, see README.md for alternative deployment options

