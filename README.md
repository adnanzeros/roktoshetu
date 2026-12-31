# RoktoSetu

A blood donation platform that connects donors with people who need blood.

## Live URL
https://your-client.vercel.app

## Server repository
https://github.com/adnanzeros/roktoshetu-server

## Purpose
To help people find a matching blood donor quickly and manage donation requests in one place.

## Key features
- Registration and login with Better Auth
- Admin, donor and volunteer dashboards with role based access
- Create, edit, delete and view donation requests
- Status filtering and pagination
- Donor search by blood group, district and upazila
- User management: block, unblock, make volunteer, make admin
- Daily, weekly and monthly request chart
- Funding with Stripe
- AI chatbot for blood donation questions
- Contact form and responsive design

## npm packages
- next, react, react-dom
- better-auth, mongodb
- framer-motion
- tailwindcss, @tailwindcss/postcss, daisyui
- babel-plugin-react-compiler

## Environment variables
MONGODB_URI, BETTER_AUTH_SECRET, BETTER_AUTH_URL, NEXT_PUBLIC_API_URL, NEXT_PUBLIC_IMGBB_KEY

## Run locally
npm install
npm run dev
