# Bookesh Omnichannel Entertainment Platform

**NOVEMBER 2025 · PROJECT REPORT**

_Submitted by_  
Shreyas Harish – RA2411003010001

_in partial fulfillment of the requirements for the degree of_  
**BACHELOR OF TECHNOLOGY** in  
**COMPUTER SCIENCE AND ENGINEERING (CORE)**

**DEPARTMENT OF COMPUTING TECHNOLOGIES**  
**COLLEGE OF ENGINEERING AND TECHNOLOGY**  
**SRM INSTITUTE OF SCIENCE AND TECHNOLOGY · KATTANKULATHUR – 603 203**

_Under the guidance of_  
**Dr. Vidhya S**  
Assistant Professor, Department of Computing Technologies

---

## BONAFIDE CERTIFICATE
Certified that the project report titled **“Bookesh Omnichannel Entertainment Platform”** is the bonafide work of **Shreyas Harish (RA2411003010001)** who carried out the project work under my supervision for the course **21CSC203P – Advanced Programming Practice**.

**Dr. Vidhya S**  
Assistant Professor, Department of Computing Technologies

---

## ABSTRACT
Bookesh is a full-stack entertainment commerce platform that unifies movie ticketing, live-event booking, premium food ordering, and cashless payments into a single responsive experience. The React + TypeScript frontend (Vite, Tailwind, ShadCN UI) surfaces curated content, interactive seat maps, and dynamic restaurant menus sourced from a lightweight Java backend and Supabase data services. Authentication, authorization, and session management flow through Supabase, while Razorpay Checkout enables secure UPI/card payments with structured booking confirmations.

**Key capabilities**
- Immersive booking journeys for cinema and event experiences with real-time seat and ticket pricing.
- Integrated food marketplace with per-restaurant catalogues and cinema-seat delivery coordination.
- Cart + payment orchestration that aggregates mixed items, applies tax logic, and invokes Razorpay for settlement.
- Responsive dashboards (home, movies, events, food) that consume REST payloads from the Java service.
- Supabase-based auth with protected routes, contextual toasts, and session persistence.
- Dynamic content refresh (dates, schedules, menus) to keep the UI current on every launch.

The platform champions transparency (clear pricing, order summaries), accessibility (multi-device UX), and sustainable operations by digitizing ticketing/food processes that traditionally relied on paper tokens and manual queues.

---

## TABLE OF CONTENTS
1. [Introduction](#chapter-1--introduction)  
2. [System Requirements](#chapter-2--system-requirements)  
3. [System Design](#chapter-3--system-design)  
4. [Module Description](#chapter-4--module-description)  
5. [Conclusion](#chapter-5--conclusion)  
6. [References](#references)  
7. [Appendix A – Run Instructions & Code Snippets](#appendix-a--run-instructions--code-snippets)

---

## CHAPTER 1 · INTRODUCTION

### 1.1 General
Bookesh digitizes end-to-end entertainment planning by merging film ticketing, concert/sports bookings, curated food menus, and checkout orchestration into one SPA. Built on modern React tooling (Vite + TypeScript) with ShadCN components, it leverages Supabase for auth/data and a minimalist Java backend for featured-event distribution. Users browse trending content, authenticate, select experiences, add food, and complete Razorpay payments without context switching.

### 1.2 Motivation
Urban consumers juggle multiple apps for tickets, food, and payments. Bookesh eliminates fragmentation, reduces kiosk lines, and improves seat/stock utilization. For operators, it supplies structured data for demand forecasting and upsell pathways (food bundles, premium seating).

### 1.3 Objectives
- Deliver a secure, mobile-friendly interface for browsing, booking, and paying.
- Provide dynamic seat/ticket pricing with visual seat selection.
- Introduce cinema/home food fulfillment with per-vendor menus.
- Centralize cart + payment handling with Razorpay integration and confirmation receipts.
- Support authenticated user journeys with Supabase sessions and protected routes.
- Expose curated event data via the Java backend for easy content refresh.

### 1.4 Scope
The current release focuses on:
- Movie bookings (seat maps, pricing tiers, add-on prompts).
- Live events (tiered tickets, venue visualization).
- Food ordering for cinema delivery or home.
- Razorpay checkout (UPI + cards) and booking confirmation screen.
- Supabase auth (email-based) and React Query caching.

Future scope includes multi-city inventory, real-time seat locking, loyalty, and admin dashboards.

### 1.5 Sustainable Development Goals
- **SDG 9 – Industry, Innovation & Infrastructure:** Digitizes entertainment infrastructure, lowering manual load.
- **SDG 12 – Responsible Consumption & Production:** Paperless tickets/receipts, optimized food prep aligned with pre-orders.
- **SDG 11 – Sustainable Cities & Communities:** Encourages organized cultural participation with transparent crowd management.

---

## CHAPTER 2 · SYSTEM REQUIREMENTS

### 2.1 Hardware Requirements
| Component | Minimum Specification |
|-----------|----------------------|
| Development Machine | Intel i5 (or Apple M-series) / 8 GB RAM / SSD |
| Runtime Device | Modern browser (Chrome, Edge, Safari, Firefox) |
| Backend Host | Java 17 runtime, 512 MB RAM for lightweight HTTP server |

### 2.2 Software Requirements
| Layer | Stack |
|-------|-------|
| OS | macOS / Windows / Linux |
| Frontend | Node.js 18+, Vite 5, React 18, TypeScript 5, TailwindCSS, ShadCN UI |
| Auth/DB | Supabase (hosted Postgres + Auth) |
| Payment | Razorpay Checkout SDK |
| Backend | Java 17, `com.sun.net.httpserver` |
| Tooling | npm, ESLint, PostCSS, TanStack React Query |

---

## CHAPTER 3 · SYSTEM DESIGN

### 3.1 Architecture Overview
- **Client SPA:** React + Vite application served statically, using React Router for pages (Home, Movies, Events, Food, Booking detail).
- **State Layers:** Context providers for Auth (Supabase) and Cart; React Query for server data caching.
- **Integration Services:**
  - Supabase SDK for authentication/session retrieval.
  - Java HTTP microservice for featured events (JSON payloads).
  - Razorpay Checkout SDK loaded on demand (custom hook ensures single script injection).
- **Assets:** Local image cache under `public/images/food` ensuring offline-friendly menus.

### 3.2 Use Case Narrative
1. User browses home feed with trending movies/events and food vendors.  
2. User authenticates via Supabase; protected routes enforce login.  
3. User selects a movie/event, chooses cinema & time or ticket tiers, and reserves seats.  
4. Food upsell prompts add-ons; restaurant menus load instantly from the local dataset.  
5. Cart review aggregates all selections with pricing, taxes, and metadata.  
6. Razorpay Checkout handles payment; success/failure handlers update UI state.  
7. Booking confirmation captures payment IDs, booking reference, and detailed receipt.

### 3.3 Component/Class Overview
- **Contexts:** `AuthContext`, `CartContext`.
- **Hooks:** `useRazorpayCheckout` (script loading + handler binding).
- **Pages:** `Index`, `Movies`, `MovieBooking`, `Events`, `EventBooking`, `Food`, `RestaurantMenu`, `Auth`, `BookingConfirmation`.
- **Backend:** `java-backend/App.java` exposing `/api/health` and `/api/featured-events`.

---

## CHAPTER 4 · MODULE DESCRIPTION

### 4.1 Movie Booking Flow
Cinema templates generate current-day showtimes with `date-fns`. Seat maps provide Standard, Premium, and VIP tiers, enforce occupied-seat blocking, and summarize pricing. Food upsell is embedded in the final tab before checkout.

### 4.2 Event Booking Flow
Event detail pages visualize venues and ticket tiers. Quantity controls enforce availability caps, and bookings push structured entries into the shared cart.

### 4.3 Food & Restaurant Experience
The `restaurantsData.ts` dataset powers both the Food landing page and in-seat ordering UI. Each vendor has a unique menu and locally cached imagery to prevent missing thumbnails.

### 4.4 Cart, Payment & Razorpay Integration
`Cart.tsx` aggregates items, computes taxes, and triggers Razorpay via the reusable hook. Successful payments clear the cart, log Razorpay IDs, and route to `BookingConfirmation`, which prints a receipt-style summary.

### 4.5 Java Backend & Supabase Services
`java-backend` serves curated event data with an embedded HTTP server. Supabase provides authentication, session events, and user metadata, consumed by `AuthProvider` for Route protection.

---

## CHAPTER 5 · CONCLUSION
Bookesh showcases a cohesive entertainment-commerce experience built with modern web tooling, Supabase auth, and Razorpay payments. It reduces friction for users planning movies or events with add-on food, while giving operators better demand visibility. Future enhancements include real-time seat locking, loyalty, and analytics dashboards.

---

## REFERENCES
1. Razorpay Docs – Web Checkout Integration  
2. Supabase Documentation – Auth & JS Client  
3. React Router v6 Documentation  
4. TanStack React Query Guide  
5. ShadCN UI + TailwindCSS Patterns  
6. Oracle Java SE 17 API (HttpServer)

---

## APPENDIX A · RUN INSTRUCTIONS & KEY COMMANDS

### A.1 Environment Setup
```bash
cp .env.example .env.local
# populate Supabase + Razorpay keys
npm install
```

### A.2 Start Java Backend
```bash
cd java-backend
JAVA_BACKEND_PORT=9090 ./run.sh
```

### A.3 Start Frontend
```bash
npm run dev
# Vite serves http://localhost:5173 or next available port
```

### A.4 Production Build
```bash
npm run build
npm run preview
```

### A.5 Razorpay Hook (Excerpt)
```ts
const { openCheckout } = useRazorpayCheckout();
openCheckout({
  amount: totals.grandTotal,
  name: "Bookesh",
  onSuccess: (response) => navigate("/booking/confirmed", { state: { ... } }),
});
```
