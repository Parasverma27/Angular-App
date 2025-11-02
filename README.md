# MEAN Stack Property Listing App

This project is a modular property listing application built with the MEAN stack (MongoDB, Express, Angular, Node.js). It features user authentication using JWT, property CRUD operations, and a modular architecture for scalability.

## Features
- User registration and login (JWT authentication)
- Property listing, creation, editing, and deletion
- User profile management
- Modular Angular frontend (auth, property, user modules)
- Modular Node.js backend (auth, property, user routes/controllers)

## Getting Started

### Backend
1. Navigate to the `backend` directory.
2. Install dependencies: `npm install`
3. Set up `.env` with MongoDB URI and JWT secret.
4. Start server: `node server.js`

### Frontend
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`
3. Start Angular app: `ng serve`

## Folder Structure
- `backend/` - Node.js/Express API
- `frontend/` - Angular client app

## API Endpoints
- `/api/auth/register` - Register user
- `/api/auth/login` - Login user
- `/api/properties` - CRUD for properties
- `/api/users/me` - Get user profile

## License
MIT
