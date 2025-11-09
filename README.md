## Bookesh App

Bookesh is a Vite + React + TypeScript single-page application styled with Tailwind and Shadcn UI components. This branch adds a lightweight Java HTTP backend that serves dynamic event data back to the frontend.

### Prerequisites

- Node.js 18+
- Java 17+ (tested with Java 23)

### Installation

```bash
npm install
```

### Running the Java backend

```bash
cd java-backend
./run.sh
```

The service starts on `http://localhost:8080` by default. Override the port with `JAVA_BACKEND_PORT=9090 ./run.sh`.

### Running the frontend

In a separate terminal from the project root:

```bash
npm run dev
```

Vite serves the site on `http://localhost:5173`. The frontend automatically requests event data from the Java backend. Configure a custom backend URL by creating a `.env` file with:

```
VITE_JAVA_BACKEND_URL=http://localhost:8080
```

### Razorpay setup

1. Copy `.env.example` to `.env.local` (or `.env.production`) and set your publishable key:
   ```
   VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
   ```
   The key must be present in all deploy environments; otherwise checkout will fail.
2. Restart `npm run dev` after changing environment variables so Vite can pick them up.

#### Optional: Server-side verification

To harden the payment flow you can add a backend callback that verifies the `razorpay_signature` with your secret key and persists the confirmed booking:

- Create a secure endpoint (for example `/api/razorpay/verify`) on your preferred backend. The Java sample service in this repo is a good starting point.
- In that endpoint, compute the HMAC SHA256 of `order_id|payment_id` with `RAZORPAY_KEY_SECRET` and compare it with the signature Razorpay returns. Reject the request if they don't match.
- Persist the booking details (movie/event/food items, user email, payment identifiers) to your datastore after successful verification.
- From the frontend, POST the Razorpay success payload to this endpoint before showing the confirmation page and only continue if the backend responds with success.

Refer to Razorpay's official docs for full examples: https://razorpay.com/docs/payments/server-integration

### Java API endpoints

- `GET /api/health` – heartbeat payload with service metadata.
- `GET /api/featured-events` – curated events displayed on the Trending Events section of the homepage.
