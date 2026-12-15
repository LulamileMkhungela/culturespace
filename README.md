# Culture Space

**Culture Space** is a South African digital platform celebrating culture, heritage and the stories behind the country. This repository contains the Culture Space web application — a full-stack e-commerce and brand platform built to reconnect South Africans with their roots through heritage-inspired merchandise, cultural goods, stories, and the broader Culture Space vision (Culture Space TV and Learn).

> *Wear your roots. Know your story.*

---

## What this site includes

- **E-commerce shop** with a 274-product South African heritage catalog across clothing, knits & knitwear, footwear, accessories, beadwork, home & living, pottery & ceramics, art & decor, paintings & prints, music & culture, sport & heritage, and cultural goods
- **Guided shop filters** (easy step flow): **1. Culture / Language** (Culture Space, Zulu, Xhosa, Ndebele, Basotho, Tsonga, Venda, Sepedi, Swati, Tswana, Khoisan, Landmarks) → **2. Product type (sub-category)** → **3. Era / Decade** (Traditional/Heritage, 1950s–2010s-Now, multi-select) → **4. For who** (Men/Women/Kids/Unisex, multi-select). When a culture is selected, sub-filters are nested under that culture and unavailable options are hidden; counts show availability.
- **Search** across products, cultures, eras and tags
- **Product detail pages** with image gallery, size/colour selection, quantity, culture/era context, and the story behind each piece
- **Cart** (persistent, localStorage) + cart drawer
- **Save for later / wishlist** (persistent) — heart/save on products
- **Full checkout flow** with:
  - **Card payment (Yoco)** (card checkout via Yoco Checkout API)
  - **Cash or card on delivery**
  - **WhatsApp order completion** (pre-filled order message to Culture Space WhatsApp)
- **Order confirmation** page with order reference and details
- **The Journal** — cultural stories (beadwork, Ndebele art, SA music, landmarks, Mai Mai & Maboneng)
- **About / Our Story** — mission, values, Culture Space TV and Learn sections
- **Contact & FAQ** — delivery, returns, payments, and contact form
- **Responsive, mobile-first design** with a South African heritage visual identity
- **African/South African imagery and design motifs** (Ndebele-inspired geometry, earthy heritage palette)

---

## Tech stack

- **Frontend:** React 18 + Vite + React Router
- **Backend:** Node.js + Express (serves API + production frontend)
- **Payments:** Yoco Checkout API (server-side checkout creation) + Cash on Delivery
- **Storage:** JSON file order store (`server/orders.json`) for demo/simple deployments

---

## Project structure

```text
.
├── public/
│   ├── favicon.svg
│   └── images/                 # Product images
├── server/
│   └── index.js                # Express API + static server
├── src/
│   ├── components/             # Header, Footer, CartDrawer, ProductCard, Newsletter
│   ├── context/                # Cart context (localStorage)
│   ├── data/                   # Product catalog + Journal stories
│   ├── pages/                  # Route pages
│   ├── utils/                  # Formatting helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Design system / styles
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment (optional but recommended for live payments)

Copy the example env file:

```bash
cp .env.example .env
```

Set your Yoco secret key:

```env
YOCO_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxx
```

- Use a **test** key (`sk_test_...`) for testing.
- Use a **live** key (`sk_live_...`) for real payments.
- If `YOCO_SECRET_KEY` is not set, the site runs in **demo mode** for Yoco checkout (the full flow is testable, but no real payment is taken). Cash on Delivery works fully in all modes.

### 3. Run in development

```bash
npm run dev
```

This starts:
- Express API on `http://localhost:4000`
- Vite dev server on `http://localhost:5173` (proxies `/api` to the server)

Open `http://localhost:5173`.

### 4. Build and run in production

```bash
npm run build
npm start
```

The production server runs on `http://localhost:4000` and serves both the API and the built frontend.

---

## Yoco payment setup

The Yoco integration uses the [Yoco Checkout API](https://developer.yoco.com/online/api-reference/checkout/payments/accept-payments/).

### How it works

1. Customer chooses **Pay online (Yoco)** at checkout.
2. The server creates an order and calls `POST https://payments.yoco.com/api/checkouts` with the order total (in ZAR cents).
3. The customer is redirected to Yoco's secure hosted checkout page.
4. After payment, Yoco redirects back to the Culture Space order confirmation page.
5. (Production) A Yoco webhook can confirm payment server-side via `POST /api/webhooks/yoco`.

### Environment variables

| Variable | Description |
|---|---|
| `YOCO_SECRET_KEY` | Your Yoco secret key (`sk_test_...` or `sk_live_...`) |
| `PORT` | Server port (default `4000`) |
| `PUBLIC_BASE_URL` | Public site URL used for Yoco success/cancel redirects (recommended in production) |

### Test mode notes

- Yoco test keys work with Yoco's test card numbers (see Yoco docs).
- The server will refuse to create a checkout if the amount is invalid (minimum R2.00).
- In this codebase, webhook signature verification should be added before going fully live (see `server/index.js` webhook handler).

### Demo mode (no key)

When `YOCO_SECRET_KEY` is not set:
- the checkout still creates an order,
- the user is redirected to an order confirmation screen,
- the screen offers a **"Simulate successful payment"** action to complete the end-to-end flow.

This is useful for local development and previews.

---

## Cash on Delivery (COD)

Cash on Delivery is fully supported:
- customer selects COD at checkout,
- order is created with `pay_on_delivery` status,
- confirmation page shows the order reference and delivery details.

## WhatsApp orders

Customers can complete an order on WhatsApp:
- from the cart or checkout, choose **Complete order on WhatsApp**,
- the site creates an order record and opens WhatsApp with a pre-filled message (items, sizes, total, customer/delivery details),
- the order confirmation page shows the reference.

Configure the destination number in `src/config.js`:

```js
export const WHATSAPP_NUMBER = '27XXXXXXXXX'; // international format, no +
```

---

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check + Yoco config status |
| `POST` | `/api/orders/cod` | Create a Cash on Delivery order |
| `POST` | `/api/checkout/yoco` | Create order + Yoco checkout (or demo redirect) |
| `POST` | `/api/orders/whatsapp` | Create a WhatsApp order record |
| `GET` | `/api/orders/:id` | Fetch an order |
| `POST` | `/api/orders/:id/confirm-demo` | Confirm a demo payment (demo mode only) |
| `POST` | `/api/orders/:id/cancel` | Cancel a pending order |
| `POST` | `/api/webhooks/yoco` | Yoco webhook receiver (production) |

---

## Notes for production

- Replace the JSON order store with a real database (Postgres, MySQL, etc.).
- Add Yoco webhook signature verification.
- Add admin/order management and email notifications.
- Set `PUBLIC_BASE_URL` to your real domain.
- Use a live Yoco key only over HTTPS.
- Review product imagery/copy rights before commercial use.

---

## Brand & content direction

Culture Space celebrates South African culture, heritage and the stories behind the country. The platform is designed around:
- culture, music, sport, clothing, places, tribes and traditions,
- heritage-inspired merchandise and cultural goods,
- storytelling (The Journal),
- and the future vision of **Culture Space TV** and **Culture Space Learn**.

Socials: [@culturespacesa](https://www.instagram.com/culturespacesa/) (Instagram / Facebook)
