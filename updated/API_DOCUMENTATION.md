# TailCity API Documentation

## Base URL
\`\`\`
http://localhost:5000/api
\`\`\`

## Authentication
All protected endpoints require JWT token in header:
\`\`\`
Authorization: Bearer <token>
\`\`\`

## Endpoints

### Auth Endpoints

#### Register
\`\`\`
POST /auth/register
Content-Type: application/json

{
  "fullname": "John Doe",
  "email": "john@example.com",
  "phone": "+92 300 1234567",
  "password": "securePassword123"
}

Response: { "success": true, "message": "User registered successfully" }
\`\`\`

#### Login
\`\`\`
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: {
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "fullname": "John Doe",
    "email": "john@example.com",
    "phone": "+92 300 1234567"
  }
}
\`\`\`

### Pet Endpoints

#### Get All Pets
\`\`\`
GET /pets?category=dogs&search=retriever&limit=50&offset=0

Response: {
  "success": true,
  "pets": [
    {
      "id": 1,
      "name": "Golden Retriever",
      "breed": "Golden Retriever",
      "category": "dogs",
      "age": "3 months",
      "gender": "Male",
      "price": "45000",
      "image": "url",
      "location": "Karachi",
      "rating": 4.9,
      "reviews": 156
    }
  ]
}
\`\`\`

#### Get Pet by ID
\`\`\`
GET /pets/1

Response: {
  "success": true,
  "pet": { ... }
}
\`\`\`

#### Create Pet (Protected)
\`\`\`
POST /pets
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Golden Retriever Puppy",
  "breed": "Golden Retriever",
  "category": "dogs",
  "age": "3 months",
  "gender": "Male",
  "price": "45000",
  "image": "url",
  "location": "Karachi",
  "description": "Beautiful golden retriever puppy"
}

Response: { "success": true, "message": "Pet added successfully" }
\`\`\`

#### Update Pet (Protected)
\`\`\`
PUT /pets/1
Authorization: Bearer <token>
Content-Type: application/json

{ "name": "Updated Name", ... }

Response: { "success": true, "message": "Pet updated successfully" }
\`\`\`

#### Delete Pet (Protected)
\`\`\`
DELETE /pets/1
Authorization: Bearer <token>

Response: { "success": true, "message": "Pet deleted successfully" }
\`\`\`

### Cart Endpoints

#### Get Cart (Protected)
\`\`\`
GET /cart
Authorization: Bearer <token>

Response: {
  "success": true,
  "items": [
    {
      "id": 1,
      "product_id": 5,
      "quantity": 2,
      "name": "Dog Food",
      "price": "1500",
      "image": "url"
    }
  ]
}
\`\`\`

#### Add to Cart (Protected)
\`\`\`
POST /cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "product_id": 5,
  "quantity": 1
}

Response: { "success": true, "message": "Added to cart" }
\`\`\`

#### Remove from Cart (Protected)
\`\`\`
DELETE /cart/5
Authorization: Bearer <token>

Response: { "success": true, "message": "Removed from cart" }
\`\`\`

### Order Endpoints

#### Create Order (Protected)
\`\`\`
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    { "product_id": 5, "quantity": 2, "price": "1500" }
  ],
  "total": "3000",
  "address": "123 Main Street, Karachi",
  "phone": "+92 300 1234567"
}

Response: {
  "success": true,
  "message": "Order created successfully",
  "orderId": 1
}
\`\`\`

#### Get Orders (Protected)
\`\`\`
GET /orders
Authorization: Bearer <token>

Response: {
  "success": true,
  "orders": [
    {
      "id": 1,
      "user_id": 1,
      "total": "3000",
      "status": "pending",
      "shipping_address": "...",
      "created_at": "2024-01-01T12:00:00Z"
    }
  ]
}
\`\`\`

### Service Endpoints

#### Get All Services
\`\`\`
GET /services

Response: {
  "success": true,
  "services": [ ... ]
}
\`\`\`

#### Book Service (Protected)
\`\`\`
POST /services/book
Authorization: Bearer <token>
Content-Type: application/json

{
  "service_id": 1,
  "date": "2024-02-01",
  "notes": "Please bring documents"
}

Response: { "success": true, "message": "Service booked successfully" }
\`\`\`

### Community Endpoints

#### Get Community Posts
\`\`\`
GET /community/posts

Response: {
  "success": true,
  "posts": [
    {
      "id": 1,
      "user_id": 1,
      "title": "Tips for new pet owners",
      "content": "...",
      "image": "url",
      "fullname": "John Doe",
      "created_at": "2024-01-01T12:00:00Z"
    }
  ]
}
\`\`\`

#### Create Community Post (Protected)
\`\`\`
POST /community/posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My experience with pet adoption",
  "content": "Great experience adopting from TailCity...",
  "image": "url"
}

Response: { "success": true, "message": "Post created successfully" }
\`\`\`

## Error Responses

\`\`\`json
{
  "error": "Error message description"
}
\`\`\`

Common HTTP Status Codes:
- 200: Success
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error
