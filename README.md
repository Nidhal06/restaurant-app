# 🍽️ La Maison — Restaurant Web Application

A modern, full-stack restaurant website with an integrated admin panel and real-time analytics dashboard, built with **Next.js 16**, **React 19**, **Firebase**, **Tailwind CSS 4**, and **Recharts**. Designed for La Maison — a Tunisian fine-dining restaurant in La Marsa, Tunisia.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase)
![Recharts](https://img.shields.io/badge/Recharts-3-8884d8?logo=data:image/svg+xml;base64,)

---

## ✨ Features

### Public Website

- **Hero** — Full-screen banner with Framer Motion entrance animations and dual CTA buttons
- **About** — Two-column restaurant story layout with scroll-triggered animations
- **Menu** — Dynamic menu fetched from Firestore with category pill filters, round-robin diversity on "All" tab, pagination (15 items/page), and TND pricing
- **Gallery** — 6-image responsive grid (1/2/3 columns) with hover zoom effects
- **Reservation** — Full booking form (1–20 guests, date/time validation with lunch & dinner slots, notes). WhatsApp link on success
- **Location** — Google Maps embed iframe with address, phone number & business hours
- **Contact** — Message form with client + server-side validation, saved to Firestore
- **Standalone `/menu` page** — Dedicated SEO-friendly menu URL with its own metadata
- **Reservation Status Lookup** (`/reservation/status`) — Customers check booking status by phone number with color-coded badges (Pending ⏳ / Confirmed ✅ / Cancelled ❌)

### Admin Panel (`/admin`)

- **Analytics Dashboard** — 8 KPI summary cards + 7 interactive charts powered by Recharts:
  - 📊 Reservations over last 30 days (bar chart)
  - 🍩 Reservation status distribution (donut chart)
  - 📈 Messages over last 30 days (area chart)
  - ⏰ Popular reservation time slots (bar chart)
  - 📂 Menu items by category (horizontal bar chart)
  - 💰 Menu price distribution (horizontal bar chart)
  - 👥 Guest count distribution (horizontal bar chart)
- **Menu Items** — Full CRUD with search, category filter, available toggle & pagination
- **Categories** — Full CRUD with auto-generated slugs, search & pagination
- **Reservations** — View, confirm, cancel, set pending, delete. Filter by status + search by name/email/phone/date. WhatsApp notification on status change with pre-filled messages. Pagination
- **Messages** — Read/unread management with "New" badge, search, filter (All/Unread/Read), pagination, delete
- **Authentication** — Firebase email/password login with admin email guard

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16.1.6](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **UI Library** | [React 19.2](https://react.dev/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) |
| **Charts** | [Recharts 3](https://recharts.org/) (Pie, Bar, Area) |
| **Animations** | [Framer Motion 12](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Database** | [Cloud Firestore](https://firebase.google.com/docs/firestore) |
| **Authentication** | [Firebase Auth](https://firebase.google.com/docs/auth) |
| **Server SDK** | [Firebase Admin SDK 13](https://firebase.google.com/docs/admin/setup) |
| **Image Optimization** | [next/image](https://nextjs.org/docs/app/api-reference/components/image) + [Sharp](https://sharp.pixelplumbing.com/) |
| **Notifications** | [React Hot Toast](https://react-hot-toast.com/) |
| **Utilities** | [clsx](https://github.com/lukeed/clsx) (conditional classnames) |
| **Linting** | ESLint 9 + eslint-config-next |
| **Formatting** | Prettier + prettier-plugin-tailwindcss |
| **Deployment** | [Vercel](https://vercel.com/) (recommended) |

---

## 📁 Project Structure

```
restaurant-app/
├── app/
│   ├── page.tsx                        # Public landing page (7 sections)
│   ├── layout.tsx                      # Root layout (fonts, SEO metadata, OG)
│   ├── globals.css                     # Tailwind v4 import + custom theme
│   ├── menu/page.tsx                   # Standalone /menu page
│   ├── reservation/
│   │   └── status/page.tsx             # Public reservation status lookup
│   ├── admin/
│   │   ├── layout.tsx                  # Auth guard + sidebar layout
│   │   ├── page.tsx                    # Analytics dashboard (charts + KPIs)
│   │   ├── login/page.tsx              # Admin login
│   │   ├── menu/page.tsx               # Menu items CRUD
│   │   ├── categories/page.tsx         # Categories CRUD
│   │   ├── reservations/page.tsx       # Reservation management + WhatsApp
│   │   └── messages/page.tsx           # Contact messages management
│   └── api/
│       ├── dashboard/route.ts          # Dashboard aggregation API (GET)
│       ├── menu/route.ts               # Menu CRUD (GET/POST/PUT/DELETE)
│       ├── categories/route.ts         # Categories CRUD (GET/POST/PUT/DELETE)
│       ├── contact/route.ts            # Public contact form (POST)
│       ├── reservations/route.ts       # Reservations CRUD (GET/POST/PUT/DELETE)
│       ├── reservations/lookup/route.ts # Public reservation lookup (GET)
│       └── messages/route.ts           # Messages API (GET/PUT/DELETE)
├── components/
│   ├── charts/
│   │   ├── StatusPieChart.tsx          # Donut chart (reservation statuses)
│   │   ├── TimelineBarChart.tsx        # Bar chart (daily counts over 30 days)
│   │   ├── CategoryBarChart.tsx        # Horizontal bar (categories, prices, guests)
│   │   ├── MessagesAreaChart.tsx       # Area chart (messages trend)
│   │   └── TimeSlotChart.tsx           # Bar chart (popular reservation hours)
│   ├── layout/
│   │   ├── Navbar.tsx                  # Glassmorphic fixed navbar + mobile menu
│   │   ├── Footer.tsx                  # 3-column footer + developer credits
│   │   └── AdminSidebar.tsx            # Admin sidebar with emoji icons
│   ├── sections/
│   │   ├── Hero.tsx                    # Full-screen hero banner
│   │   ├── About.tsx                   # Restaurant story section
│   │   ├── Menu.tsx                    # Menu with filters & pagination
│   │   ├── Gallery.tsx                 # Photo gallery grid
│   │   ├── Reservation.tsx             # Reservation form (lunch/dinner slots)
│   │   ├── Location.tsx                # Google Maps + business hours
│   │   └── Contact.tsx                 # Contact message form
│   └── ui/
│       ├── Button.tsx                  # Reusable button component
│       ├── Input.tsx                   # Input, Textarea, Select components
│       ├── Modal.tsx                   # Modal dialog
│       ├── ConfirmDialog.tsx           # Confirmation dialog
│       ├── Spinner.tsx                 # Loading spinner
│       ├── Toast.tsx                   # Toast notification wrapper
│       └── Pagination.tsx              # Reusable pagination (15/page)
├── lib/
│   ├── constants.ts                    # Restaurant config, nav links, hours
│   ├── validations.ts                  # Contact & reservation form validation
│   ├── firebase/
│   │   ├── config.ts                   # Firebase client SDK init
│   │   ├── admin.ts                    # Firebase Admin SDK init (server)
│   │   └── auth.tsx                    # AuthProvider, useAuth hook, isAdmin
│   └── firestore/
│       ├── categories.ts               # Client-side category helpers
│       ├── menu.ts                     # Client-side menu helpers
│       └── messages.ts                 # Client-side message helpers
├── types/
│   └── index.ts                        # Shared TypeScript interfaces
├── public/
│   └── images/                         # hero.png, about.png, placeholder.png
│       └── gallery/                    # 1.png – 6.png
├── firestore.rules                     # Firestore security rules
├── DEPLOYMENT.md                       # Step-by-step deployment guide
├── IMAGE_GUIDE.md                      # Image replacement guide (French)
├── MENU_DATA.md                        # Full 15-category, 141-dish menu data
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- A [Firebase project](https://console.firebase.google.com/) with Firestore & Authentication enabled

### 1. Clone the repository

```bash
git clone https://github.com/Nidhal06/restaurant-app.git
cd restaurant-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# Firebase Client SDK
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase Admin SDK
FIREBASE_ADMIN_PROJECT_ID=your_project_id
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# App Config
NEXT_PUBLIC_ADMIN_EMAIL=admin@restaurant.com
NEXT_PUBLIC_RESTAURANT_NAME=La Maison
NEXT_PUBLIC_RESTAURANT_PHONE=21699078443
NEXT_PUBLIC_WHATSAPP_NUMBER=21699078443
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=https://www.google.com/maps/embed?pb=...
```

### 4. Set up Firebase

1. Enable **Firestore** in your Firebase console
2. Enable **Email/Password** authentication
3. Create an admin user with the email matching `NEXT_PUBLIC_ADMIN_EMAIL`
4. Deploy Firestore security rules: `firebase deploy --only firestore:rules`

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site and [http://localhost:3000/admin](http://localhost:3000/admin) for the admin panel.

---

## 📦 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🔌 API Routes

| Endpoint | Methods | Access | Description |
|---|---|---|---|
| `/api/dashboard` | GET | Admin | Aggregated stats + chart data for all collections |
| `/api/menu` | GET, POST, PUT, DELETE | Public read / Admin write | Menu items CRUD |
| `/api/categories` | GET, POST, PUT, DELETE | Public read / Admin write | Categories CRUD |
| `/api/contact` | POST | Public | Submit contact message |
| `/api/reservations` | GET, POST, PUT, DELETE | Public create / Admin manage | Reservations CRUD |
| `/api/reservations/lookup` | GET | Public | Lookup reservations by phone number |
| `/api/messages` | GET, PUT, DELETE | Admin | Contact messages management |

---

## 📊 Data Models

| Model | Fields |
|---|---|
| **MenuItem** | `id`, `name`, `description`, `price`, `category`, `image`, `available`, `createdAt`, `updatedAt` |
| **Category** | `id`, `name`, `slug`, `order` |
| **Reservation** | `id`, `name`, `phone`, `email`, `date`, `time`, `guests`, `notes`, `status` (`pending` / `confirmed` / `cancelled`), `createdAt` |
| **ContactMessage** | `id`, `name`, `phone`, `message`, `createdAt`, `read` |

---

## 📈 Dashboard Analytics

The admin dashboard at `/admin` provides real-time analytics computed server-side via the `/api/dashboard` endpoint:

### KPI Summary Cards
| Card | Description |
|---|---|
| Menu Items | Total menu items across all categories |
| Categories | Number of active categories |
| Messages | Total contact messages received |
| Unread | Unread messages requiring attention |
| Reservations | Total reservation bookings |
| Pending Res. | Reservations awaiting confirmation |
| Total Guests | Sum of all guest counts |
| Avg. Guests | Average party size across bookings |

### Interactive Charts (Recharts)
| Chart | Type | Data |
|---|---|---|
| Reservations — Last 30 Days | Bar | Daily reservation count |
| Reservations by Status | Donut/Pie | Pending / Confirmed / Cancelled split |
| Messages — Last 30 Days | Area | Daily message volume with gradient |
| Popular Reservation Times | Bar | Bookings grouped by hour slot |
| Menu Items by Category | Horizontal Bar | Item count per category (multi-color) |
| Menu Price Distribution | Horizontal Bar | Items in 5 price ranges (0–50, 50–100, 100–200, 200–500, 500+ TND) |
| Guest Count Distribution | Horizontal Bar | Frequency of each party size |

All charts are lazy-loaded with `next/dynamic` (SSR disabled) for optimal performance.

---

## 🔒 Security

- **Firestore Rules** — Public read for menu & categories; public create for messages & reservations; admin-only write/update/delete
- **Admin Auth** — Firebase email/password with admin email guard via `isAdmin` check
- **Dual SDK Pattern** — Client SDK for auth context; Admin SDK for all API routes (secure server-side operations)
- **API Routes** — All data mutations go through server-side Firebase Admin SDK
- **Security Headers** — `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`
- **Input Validation** — Client-side + server-side validation for all forms (contact, reservation)

---

## ⚡ Performance Optimizations

- **Image Optimization** — `next/image` with AVIF/WebP formats, Sharp processing, responsive `sizes` hints
- **Font Optimization** — Geist Sans & Mono loaded via `next/font` (zero layout shift)
- **Code Splitting** — Automatic per-route splitting + `next/dynamic` for chart components
- **Server-Side Aggregation** — Dashboard API computes all stats in a single request (vs. 4 separate calls)
- **Viewport Animations** — Framer Motion triggers only when elements scroll into view
- **Tailwind v4** — Automatic unused CSS purging at build time
- **Smooth Scrolling** — Native `scroll-behavior: smooth` for anchor navigation
- **SEO** — Full metadata, OpenGraph tags, Twitter cards, robots directives, title templates

---

## 🌐 Deployment

Recommended deployment on **Vercel**. See [DEPLOYMENT.md](DEPLOYMENT.md) for a detailed step-by-step guide covering:

- Firebase project setup (Firestore + Auth + Security Rules)
- Environment variables configuration
- Vercel import & deployment
- Custom domain configuration
- Performance optimization checklist

---

## 🗂️ Additional Docs

| Document | Description |
|---|---|
| [DEPLOYMENT.md](DEPLOYMENT.md) | Full deployment guide for Vercel + Firebase |
| [IMAGE_GUIDE.md](IMAGE_GUIDE.md) | Guide for replacing placeholder images with real photos (French) |
| [MENU_DATA.md](MENU_DATA.md) | Complete 15-category, 141-dish Tunisian/French fine-dining menu with prices |

---

## 👨‍💻 Author

**Nidhal Gharbi**

- 🌐 [Portfolio](https://nidhalgharbi.netlify.app/)
- 💼 [LinkedIn](https://www.linkedin.com/in/nidhal-gharbi-536140385/)
- 🐙 [GitHub](https://github.com/Nidhal06/)
- ✉️ [nidhalgharbi5@gmail.com](mailto:nidhalgharbi5@gmail.com)

---

## 📄 License

This project is private and not licensed for public distribution.
