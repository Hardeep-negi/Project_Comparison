# Product Price Comparison Website

Full-stack MERN product comparison platform with dynamic MongoDB products, seeded mock categories, wishlist, compare flow, and admin management UI.

## Workspace

- `client/` - React + Vite + Tailwind frontend
- `server/` - Express + MongoDB backend using MVC

## Setup

1. Install dependencies:
   - `npm.cmd install --workspaces`
2. Create `server/.env` from `server/.env.example`
3. Add your MongoDB Atlas connection string when prompted
4. Run the backend seed script:
   - `npm.cmd run seed --workspace server`
5. Start both apps in separate terminals:
   - `npm.cmd run dev --workspace server`
   - `npm.cmd run dev --workspace client`
