# kunziteMotors

This project is prepared as a demo site for Razorpay verification. Key notes:

- Data is static for demo/verification: demo car records live in `src/data/cars.json` and the frontend reads them directly.
- There are no backend APIs, databases, or external services required to run this demo.
- Payment integration for verification should use Razorpay Hosted Payment Links (HPL). The UI includes a demo "Book Now" button that opens a placeholder hosted link — replace with your real hosted link when ready.

- Demo authentication: simple sign up / sign in stored in `localStorage` (no real security). Use the auth dialog to create an account, which persists locally for the demo.

How it was adapted for verification:

- Removed runtime API fetches from the frontend and replaced them with synchronous static data initialization.
- API routes are not required for the demo; the UI performs client-side filtering and simulates add/edit/delete locally for demonstration.

To run locally:

1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`

For Razorpay verification, provide the hosted payment link(s) to Razorpay and point the "Book Now" CTA to those links.

