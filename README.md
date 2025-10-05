# StackMart eCommerce Platform

A full-featured eCommerce platform built with the MERN stack (MongoDB, Express, React, Node.js) and enhanced with modern authentication via Clerk.

## Features

- Full featured shopping cart
- Product reviews and ratings
- Product search and filtering
- User profile with orders
- Admin product, user, and order management
- Checkout process with shipping and payment
- PayPal / Stripe integration
- Database seeding (products & users)

## Environment Setup

Before running this application, you need to set up environment variables. The project uses separate `.env` files for backend and frontend:

### Root Directory `.env`

```
# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/ecommerce-store

# Security settings
JWT_SECRET=your_jwt_secret_here

# Email Configuration
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_password
EMAIL_FROM="Your Name <your_email@example.com>"

# Node environment
NODE_ENV=development

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe Payment Gateway
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret

# Clerk Authentication
REACT_APP_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

### Frontend `.env`

```
# Clerk Configuration for Create React App
REACT_APP_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

# Stripe Configuration
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## Installation

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/StackMart-Ecommerce-.git
   cd StackMart-Ecommerce-
   ```

2. Install dependencies (root, backend, frontend)
   ```bash
   npm install
   cd frontend
   npm install
   cd ..
   ```

3. Set up environment variables
   - Copy `.env.example` to `.env` and update with your values
   - Copy `frontend/.env.example` to `frontend/.env` and update with your values

4. Seed the database
   ```bash
   npm run data:import
   ```

5. Run the application
   ```bash
   # Run backend only
   npm run server
   
   # Run frontend only
   npm run client
   
   # Run both
   npm run dev
   ```

## Usage

### Customer Features
- Browse products, add to cart, and checkout
- Create an account and login
- View order history and profile
- Leave product reviews

### Admin Features
- Manage products (add, update, delete)
- Manage users
- View and update order status
- Access sales data and dashboard

## Security Notes

- This project uses environment variables for sensitive data
- Never commit your actual `.env` files to version control
- Use the provided `.env.example` files as templates

## License

This project is licensed under the MIT License.

## Acknowledgments

- Design inspired by various modern eCommerce platforms
- Leverages the MERN stack with additional technologies
- Includes Clerk for modern authentication
- Stripe for payment processing