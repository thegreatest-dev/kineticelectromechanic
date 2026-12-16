# Kinetic Electromechanic Website

The official company website for **Kinetic Electromechanic**, showcasing the company's services and a gallery of previous and ongoing projects. Built with Next.js and plain CSS, with project content and images managed through a headless CMS so the team can update the site without touching code.

---

## Table of Contents

- [Overview](#overview)
- [Services Featured](#services-featured)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Content Management](#content-management)
- [Deployment](#deployment)
- [Domain, DNS and Email](#domain-dns-and-email)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [Contact](#contact)

---

## Overview

This project refreshes and extends the existing Kinetic Electromechanical website. Key goals:

- Present the company's services clearly and professionally
- Showcase **previous and present jobs** through image galleries
- Deliver a fast, responsive experience on desktop and mobile
- Let non-technical staff add and update projects and photos through a CMS
- Keep a consistent look based on the company logo

## Services Featured

1. **Air conditioning**: design, installation and maintenance (VRF, chillers, DX systems) for residential, commercial and public facilities
2. **Electrical and high voltage installation**: including electrical substation systems
3. **Plumbing systems**: design and installation, including fire fighting pump systems
4. **Facility management**
5. **Mechanical installation**

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) (React) |
| Styling | Plain CSS (no Tailwind) |
| CMS and image hosting | [Sanity](https://www.sanity.io/) |
| Hosting | Namecheap (static export) or Vercel; see [Deployment](#deployment) |
| Domain / DNS | GoDaddy |
| Email | Zoho |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (comes with Node.js)
- Git

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd <project-folder>

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local
# then fill in the values (see below)

# 4. Start the development server
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create a `.env.local` file in the project root. Never commit this file.

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

Add any additional variables here as the project grows (for example, a contact form endpoint).

## Project Structure

> Adjust this section to match the actual folders in the repository.

```
.
├── app/ or pages/        # Routes (Home, About, Services, Projects, Contact)
├── components/           # Reusable UI components (Header, Hero, Gallery, Footer)
├── styles/               # Global CSS and shared design tokens
├── lib/                  # CMS client and data-fetching helpers
├── public/               # Static assets (logo, favicon, fonts)
├── next.config.js        # Next.js configuration
└── package.json
```

## Design System

The visual identity is derived from the company logo and shared across the whole project through CSS variables, so every page stays consistent.

| Role | Colour family | Used for |
| --- | --- | --- |
| Primary | Navy | Header, dropdown menus, footer |
| Accent | Orange | Headings, active states, highlights |
| Hover | Light blue | Hover and focus states |

Guidelines:

- Define colours once as CSS variables (for example in `styles/globals.css`) and reuse them everywhere. Avoid hardcoding hex values in components.
- Custom fonts are loaded at the project level. Keep header font weights light to avoid a heavy look.
- The homepage hero should fit within a single viewport without scrolling, and the logo background should blend with the hero to avoid a white gap under the header.

## Content Management

Project galleries and images are managed in **Sanity**. The client logs into the Sanity dashboard to add content, and the website fetches it automatically.

### Project content type

| Field | Type | Purpose |
| --- | --- | --- |
| Title | Text | Name of the job or project |
| Status | Select | `Completed` or `Ongoing` |
| Service category | Select | One of the five services |
| Description | Text | Short summary of the work |
| Gallery | Image array | Photos of the job |

### Adding a project (for the client)

1. Log in to the Sanity dashboard.
2. Open **Projects** and click **Create new**.
3. Fill in the details and upload photos.
4. Click **Publish**.
5. The site updates on its next build or refresh (see [Deployment](#deployment)).

### Image guidelines

- Use clear, well-lit, high-quality photos
- Landscape orientation works best for galleries
- Sanity automatically resizes and optimises images when they are served

## Deployment

The site can be deployed in one of two ways.

### Option A: Static export (Namecheap or any static host)

Shared hosting usually cannot run a Next.js server, so export the site as static files.

1. In `next.config.js`, set:
   ```js
   const nextConfig = {
     output: 'export',
     images: { unoptimized: true },
   };
   module.exports = nextConfig;
   ```
2. Build the site:
   ```bash
   npm run build
   ```
3. Upload the contents of the generated `out/` folder to the hosting account's `public_html` directory.
4. Make sure an SSL certificate is installed and active.

Because the output is static, **new CMS content only appears after the site is rebuilt and re-uploaded**. To automate this, connect a Sanity webhook to a build service (such as GitHub Actions or Netlify's free tier) that rebuilds and deploys on every publish.

### Option B: Vercel

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Add the environment variables from [above](#environment-variables).
4. Deploy. Vercel rebuilds automatically on every push, and CMS changes can trigger rebuilds through a webhook.

## Domain, DNS and Email

| Item | Provider | Notes |
| --- | --- | --- |
| Domain / DNS | GoDaddy | Point records to the chosen host after deployment |
| Email | Zoho | Managed by the client. Do not change MX records without confirming |

Before going live, confirm with the client:

- Who owns the domain and who can modify it
- Access to GoDaddy DNS settings
- That existing Zoho email records stay untouched during the switch

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build locally (server mode only) |
| `npm run lint` | Check code for issues |

## Contributing

1. Create a branch for your change: `git checkout -b feature/short-description`
2. Make your changes and test them locally
3. Commit with a clear message: `git commit -m "Add projects gallery section"`
4. Push and open a pull request

## Contact

**Kinetic Electromechanical**
Website: _add live URL_
Email: _add company email_

**Developer:** Daniel
