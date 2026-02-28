# Deployment Guide — Restaurant App

## Prerequisites

- Node.js 18+
- Firebase project with Firestore & Authentication enabled
- Vercel account

---

## 1. Firebase Setup

### a) Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Firestore Database** (production mode)
4. Enable **Authentication** → Email/Password provider
5. Create an admin user with the email matching `NEXT_PUBLIC_ADMIN_EMAIL`

### b) Get Client SDK Config
1. Project Settings → General → Web app → Register app
2. Copy the config values to `.env.local`

### c) Get Admin SDK Credentials
1. Project Settings → Service Accounts → Generate new private key
2. Copy `project_id`, `client_email`, and `private_key` to `.env.local`

### d) Deploy Firestore Rules
```bash
firebase deploy --only firestore:rules
```

---

## 2. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in all values:

```bash
cp .env.local.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase client API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID |
| `FIREBASE_ADMIN_PROJECT_ID` | Same as project ID |
| `FIREBASE_ADMIN_CLIENT_EMAIL` | Service account email |
| `FIREBASE_ADMIN_PRIVATE_KEY` | Service account private key (keep `\n` escapes) |
| `NEXT_PUBLIC_ADMIN_EMAIL` | Admin email for role check |
| `NEXT_PUBLIC_RESTAURANT_NAME` | Restaurant display name |
| `NEXT_PUBLIC_RESTAURANT_PHONE` | Restaurant phone number |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (no +/spaces) |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Google Maps embed iframe URL |

---

## 3. Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` for the public site and `/admin/login` for admin.

---

## 4. Deploy to Vercel

### a) Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

### b) Import to Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Framework: **Next.js** (auto-detected)
4. Add all environment variables from `.env.local`
5. Click **Deploy**

### c) Custom Domain (Optional)
1. Vercel Dashboard → Project → Settings → Domains
2. Add your domain and configure DNS

---

## 5. Performance Optimizations Applied

| Optimization | Detail |
|---|---|
| **Image Optimization** | `next/image` with AVIF/WebP, responsive `sizes`, lazy loading |
| **Font Optimization** | `next/font/google` with variable fonts (no layout shift) |
| **Code Splitting** | Automatic via Next.js App Router |
| **Server-Side Rendering** | Metadata generated server-side for SEO |
| **API Routes** | Secure server-side Firestore operations via Firebase Admin SDK |
| **Bundle Size** | Minimal dependencies, tree-shakeable Firebase v9 modular SDK |
| **CSS** | Tailwind CSS with purging (only used classes ship) |
| **Animations** | Framer Motion with `viewport={{ once: true }}` for lazy triggers |
| **Security Headers** | X-Content-Type-Options, X-Frame-Options, X-XSS-Protection |
| **Accessibility** | Semantic HTML, ARIA labels, focus-visible states, keyboard navigation |
| **RTL-Ready** | `dir="ltr"` on html, `tailwindcss-rtl` installed for future RTL support |

### Lighthouse Target: 95+
- Performance: Optimized images, fonts, code splitting
- Accessibility: Semantic markup, ARIA, focus management
- Best Practices: Security headers, HTTPS, modern APIs
- SEO: Metadata, Open Graph, structured content

---

## 6. Folder Structure

```
├── app/
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with metadata
│   ├── page.tsx              # Public landing page
│   ├── menu/page.tsx         # Dedicated menu page (SEO)
│   ├── admin/
│   │   ├── layout.tsx        # Admin layout with auth guard
│   │   ├── page.tsx          # Dashboard
│   │   ├── login/page.tsx    # Admin login
│   │   ├── menu/page.tsx     # Menu CRUD
│   │   ├── categories/page.tsx # Category CRUD
│   │   └── messages/page.tsx # Message management
│   └── api/
│       ├── contact/route.ts  # Contact form submission
│       ├── menu/route.ts     # Menu CRUD API
│       ├── categories/route.ts # Categories CRUD API
│       └── messages/route.ts # Messages delete API
├── components/
│   ├── layout/               # Navbar, Footer, AdminSidebar
│   ├── sections/             # Hero, About, Menu, Gallery, Location, Contact
│   └── ui/                   # Button, Input, Modal, ConfirmDialog, Spinner, Toast
├── lib/
│   ├── constants.ts          # App-wide constants
│   ├── validations.ts        # Form validation
│   ├── firebase/             # Firebase client & admin config, auth context
│   └── firestore/            # Firestore CRUD helpers (menu, categories, messages)
├── types/index.ts            # Shared TypeScript interfaces
├── public/images/            # Static images
├── firestore.rules           # Firestore security rules
├── .env.local.example        # Environment variable template
└── DEPLOYMENT.md             # This file
```
