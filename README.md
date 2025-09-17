# E-Commerce Project

A modern e-commerce platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **User Authentication**: Login, register, password management
- **Product Management**: Browse products with filtering and search
- **Shopping Cart**: Add, remove, and update items
- **Wishlist**: Save products for later
- **Order Management**: Place orders and track order history
- **Payment Processing**: Simulated payment flow
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Authentication**: Custom JWT authentication

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── (auth)/           # Authentication pages
│   ├── (shop)/           # E-commerce pages
│   └── api/              # API routes
├── components/           # Reusable components
│   ├── layout/           # Layout components
│   └── ui/               # UI components
├── contexts/             # React Context providers
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── services/             # API service functions
├── styles/               # Global styles
├── types/                # TypeScript type definitions
└── utils/                # Helper functions
```

## Main Pages

- **Home**: Featured products and categories
- **Products**: Product listing with filters
- **Product Detail**: Detailed product information
- **Categories**: Browse products by category
- **Brands**: Browse products by brand
- **Cart**: Shopping cart management
- **Wishlist**: Saved products
- **Checkout**: Multi-step checkout process
- **Orders**: Order history and details
- **Account**: User profile and settings

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
