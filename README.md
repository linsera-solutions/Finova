# Finova — Premium B2B SaaS Platform

Finova is a fictional B2B SaaS platform designed to demonstrate client-ready full-stack product engineering, modern UI/UX design, frontend architecture, and responsive web performance.

Finova helps small and growing businesses monitor their financial operations, track revenue streams and operating expenses, understand cash flow runway, and manage business insights from one centralized workspace.

**Live Preview** [Finova](https://finova-lilac-three.vercel.app/)

---

## 🌟 Key Features

1. **Interactive SaaS Dashboard Preview**
   - KPI metrics overview (Total Revenue, Operating Expenses, Net Profit Margin, Cash Runway).
   - Dynamic monthly financial trajectory SVG chart with hover tooltips.
   - Filterable transaction logs with status badges (Completed, Pending, Review).
   - Sidebar tab switching (Overview, Transactions, Reports, AI Insights).

2. **Full Responsive Marketing Site**
   - **Hero Section**: High-converting messaging, CTAs, social proof, and embedded product frame.
   - **Key Metrics & Statistics**: Real-time SaaS growth numbers and performance indicators.
   - **6 Core Feature Cards**: Revenue Tracking, Expense Management, Financial Insights, Automated Reports, Team Collaboration, Secure Data.
   - **How It Works**: 3-step onboarding workflow guide.
   - **Business Outcomes**: Real-world business benefits focus.
   - **Customer Stories & Testimonials**: Fictional founder and COO testimonials.
   - **Pricing Plans Page**: Monthly vs. Annual 20% discount toggle, feature breakdown matrix, and FAQs.
   - **Dedicated Features Page**: Deep dive into Financial Visibility, Reporting, Collaboration, and Predictive Insights.
   - **About Page**: Story, mission, operating principles, and product values.
   - **Interactive Contact Page**: Validated inquiry form with required field checks, email format validation, loading state, and success confirmation.

3. **Accessibility & Design System**
   - Built with Tailwind CSS and CSS design tokens (`globals.css`).
   - Accessible keyboard focus rings, single-item FAQ accordions with ARIA attributes, and high-contrast color scheme.
   - Mobile menu overlay drawer with smooth animations.
   - `prefers-reduced-motion` CSS support.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Components**: Custom reusable components (Button, Card, Badge, Accordion, Navbar, Footer)

---

## 📁 Project Structure

```
Finova/
├── src/
│   ├── app/
│   │   ├── about/          # /about route
│   │   ├── contact/        # /contact route with validated form
│   │   ├── features/       # /features route
│   │   ├── pricing/        # /pricing route with toggle & comparison
│   │   ├── globals.css     # Design tokens, variables & glass utility classes
│   │   ├── layout.tsx      # Root layout with fonts, metadata, Navbar & Footer
│   │   ├── page.tsx        # Homepage with hero, metrics & dashboard frame
│   │   └── not-found.tsx   # Custom 404 error page
│   ├── components/
│   │   ├── dashboard/      # Interactive SaaS Dashboard preview
│   │   ├── layout/         # Navbar and Footer components
│   │   └── ui/             # Reusable UI primitives (Button, Card, Badge, Accordion)
│   ├── lib/
│   │   └── mock-data.ts    # Centralized mock business data & metrics
│   └── types/
│       └── index.ts        # TypeScript data contracts & interfaces
├── public/                 # Static assets & favicons
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies & build scripts
```

---

## 🚀 Local Setup & Development

### 1. Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### 2. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 3. Run Development Server
Start the local Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for Production
To build the production bundle and verify type-checking:
```bash
npm run build
```

To start the production server:
```bash
npm run start
```

---

## 📌 Portfolio Disclaimer

Finova is a **portfolio demonstration project** designed to showcase modern B2B SaaS web development, UI design, component architecture, and responsive UX design. Finova is not a registered real-world company or active commercial entity.
