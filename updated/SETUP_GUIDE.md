# TailCity - Full Stack Pet Marketplace Setup Guide

## Project Overview
TailCity is a comprehensive pet marketplace platform with React frontend and Node.js/Express backend.

## Prerequisites
- Node.js 14+ installed
- MySQL Server installed and running
- Git (optional)

## Backend Setup

### 1. Install Dependencies
\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Database Setup
- Open MySQL command line or MySQL Workbench
- Run the SQL queries from `database.sql` to create tables

Alternatively, use MySQL command:
\`\`\`bash
mysql -u root -p < database.sql
\`\`\`

### 3. Environment Configuration
Update `backend/.env`:
\`\`\`env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=tailcity
PORT=5000
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:3000
\`\`\`

### 4. Start Backend Server
\`\`\`bash
npm run dev
\`\`\`
Server will run on http://localhost:5000

## Frontend Setup

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Environment Configuration
Create `.env.local`:
\`\`\`env
VITE_API_URL=http://localhost:5000/api
\`\`\`

### 3. Start Frontend
\`\`\`bash
npm run dev
\`\`\`
Frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Pets
- GET `/api/pets` - Get all pets
- GET `/api/pets/:id` - Get pet details
- POST `/api/pets` - Create pet (requires auth)
- PUT `/api/pets/:id` - Update pet
- DELETE `/api/pets/:id` - Delete pet

### Shopping
- GET `/api/cart` - Get user cart
- POST `/api/cart/add` - Add to cart
- DELETE `/api/cart/:product_id` - Remove from cart
- POST `/api/orders` - Create order
- GET `/api/orders` - Get user orders

### Services
- GET `/api/services` - Get all services
- POST `/api/services/book` - Book service

### Community
- GET `/api/community/posts` - Get posts
- POST `/api/community/posts` - Create post

## Database Schema

### Tables
1. **users** - User accounts
2. **pets** - Pet listings
3. **products** - Accessories/Shop items
4. **cart** - Shopping cart
5. **orders** - User orders
6. **order_items** - Order details
7. **services** - Pet services
8. **service_bookings** - Service bookings
9. **community_posts** - Community discussions
10. **community_comments** - Post comments
11. **lost_found_posts** - Lost & found listings
12. **favorites** - User wishlists

## Features

### Frontend Features
- User Authentication (Login/Register)
- Pet Marketplace with filters
- Shopping cart & checkout
- User Dashboard
- Community forum
- Lost & Found section
- Services booking
- Responsive design

### Backend Features
- JWT authentication
- CRUD operations for all entities
- User session management
- Order processing
- Secure password hashing
- Database indexes for performance

## Testing

### Test User Accounts
After running the server, you can use these credentials:

**Test Login:**
- Email: test@example.com
- Password: password123

To create test accounts, use the signup page on the frontend.

## Troubleshooting

### MySQL Connection Error
- Ensure MySQL is running
- Check DB_HOST, DB_USER, DB_PASSWORD in .env
- Verify database exists: `SHOW DATABASES;`

### CORS Error
- Ensure backend is running on correct port
- Check FRONTEND_URL in backend .env
- Clear browser cache

### Token Error
- Clear localStorage in browser
- Re-login to get new token
- Check JWT_SECRET in backend .env

## Deployment

### Frontend Deployment (Vercel)
\`\`\`bash
npm run build
vercel deploy
\`\`\`

### Backend Deployment (Heroku)
\`\`\`bash
heroku create your-app-name
git push heroku main
\`\`\`

Set environment variables in Heroku dashboard.

## Performance Tips
- Database indexes are already created
- Use pagination for large datasets
- Cache frequently accessed data
- Optimize image sizes

## Security Considerations
- Change JWT_SECRET in production
- Use HTTPS for production
- Validate all user inputs
- Implement rate limiting
- Use strong database passwords

## Support
For issues or questions, refer to the API documentation or check the error logs.
