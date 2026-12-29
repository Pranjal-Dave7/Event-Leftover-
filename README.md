# Event Leftover Connector (MVP)

A React + Vite + Tailwind CSS mobile-first starter frontend with mock local storage and distinct seams for Supabase and Gemini AI.

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Run development server**:
   ```bash
   npm run dev
   ```
3. **Switch Roles**: Use the floating Dev Role Switcher pill in the bottom-right or top header to instantly jump between Donor, Verified NGO, Pending NGO, Admin, and 2-Strike Donor accounts.

## Architecture & Seams
- **`src/services/api.js`**: All database and auth interactions. Currently backed by `localStorage` seeded with mock fixtures, with explicit `// TODO: Supabase` markers.
- **`src/services/aiAnalysis.js`**: Gemini food analysis and safety rules engine. Currently simulated deterministically with 8s timeout handling and strict time/storage rules.
- **`src/context/AppStateContext.jsx`**: Global state provider coordinating local storage sync and ticking countdown timers every second.
