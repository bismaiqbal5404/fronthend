# Quick Start Guide

## Getting Started in 5 Minutes

### Step 1: Backend Setup
\`\`\`bash
cd backend
npm install
node init-db.js
npm run dev
\`\`\`

Backend will run on: http://localhost:5000

### Step 2: Frontend Setup (New Terminal)
\`\`\`bash
npm install
npm run dev
\`\`\`

Frontend will run on: http://localhost:3000

### Step 3: Access the Application
Open http://localhost:3000 in your browser

### Step 4: Test the Features

**Create Account:**
1. Click "Sign Up Now" on login page
2. Fill in your details
3. Create account

**Login:**
1. Use your registered email and password
2. Click "Login to TailCity"

**Browse Pets:**
1. Click "Marketplace" in navigation
2. Browse available pets
3. Search or filter by category

**Add to Cart:**
1. Click "Buy Now" on any pet
2. Confirm purchase details
3. Complete checkout

## Test Credentials
After setup, you can create test accounts through the signup page.

## Backend API Testing
Use Postman or curl to test APIs:

\`\`\`bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": "Test User",
    "email": "test@example.com",
    "phone": "+92 300 1234567",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get Pets
curl http://localhost:5000/api/pets
\`\`\`

## Common Issues

### MySQL Not Running
\`\`\`bash
# Windows
mysql -u root -p

# Mac/Linux
sudo systemctl start mysql
\`\`\`

### Port 5000 Already in Use
Change PORT in backend/.env

### CORS Error
Ensure both backend and frontend are running and FRONTEND_URL is correct in .env

## Next Steps
1. Explore the codebase
2. Read API_DOCUMENTATION.md
3. Customize branding/colors
4. Add payment integration
5. Deploy to production

For more details, see SETUP_GUIDE.md and API_DOCUMENTATION.md
