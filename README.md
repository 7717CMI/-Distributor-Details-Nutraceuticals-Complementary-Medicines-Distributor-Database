# Distributor Details - Nutraceuticals/Complementary Medicines Distributor Database

A professional web application for viewing and managing distributor intelligence data for Nutraceuticals and Complementary Medicines across multiple countries.

## Features

- **Multi-Country Data**: View distributor data for Singapore, India, Malaysia, Hong Kong, Philippines, and Japan
- **Excel Integration**: Loads data directly from Excel files with automatic header detection
- **Color-Coded Tables**: Tables use the same color scheme as the source Excel file for easy identification
- **Search Functionality**: Search across all distributor data
- **CSV Export**: Export filtered data to CSV format
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **XLSX** for Excel file parsing
- **React Router** for navigation

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will start on `http://localhost:3006`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment on Vercel

This project is configured for Vercel deployment:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect the Vite configuration and deploy

The `vercel.json` file is already configured with the correct settings.

## Project Structure

```
d08-main/
├── src/
│   ├── components/      # React components
│   ├── lib/            # Utilities and Excel reader
│   ├── pages/          # Page components
│   └── App.tsx         # Main app component
├── public/             # Static assets including Excel file
├── index.html          # HTML entry point
└── vite.config.ts      # Vite configuration
```

## Data Structure

The application reads data from Excel files with the following structure:
- Row 6 contains the column headers
- Data starts from Row 7
- Multiple sheets are supported (one per country)

## License

Private project - All rights reserved
