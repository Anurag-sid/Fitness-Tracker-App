# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a full-stack fitness tracking application with:
- **Frontend**: React 18 with TypeScript, Tailwind CSS, and Zustand for state management
- **Backend**: Node.js/Express API with TypeScript, MongoDB/Mongoose, and OpenAI integration
- **Infrastructure**: Docker Compose orchestration with MongoDB and optional Redis

## Common Development Commands

### Backend Development
```bash
# Install dependencies
cd backend
npm install

# Development mode with hot reload
npm run dev

# Build TypeScript to JavaScript
npm run build

# Production mode
npm start

# Run tests
npm test
```

### Frontend Development
```bash
# Install dependencies
cd frontend
npm install

# Development server (proxies API to localhost:5000)
npm start

# Production build
npm run build

# Run tests (uses React Testing Library)
npm test
```

### Docker Operations
```bash
# Start entire stack
docker-compose up -d

# Rebuild and start
docker-compose up --build -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f [service-name]

# Access MongoDB shell
docker exec -it fitness-tracker-db mongosh
```

### Environment Setup
```bash
# Backend requires .env file
cd backend
cp .env.example .env
# Edit .env with required values (MongoDB URI, JWT secret, OpenAI key)
```

## Architecture & Code Organization

### Backend Architecture

The backend follows a layered MVC-style architecture with clear separation of concerns:

```
backend/src/
├── controllers/    # Request handlers, validation, response formatting
├── services/       # Business logic, OpenAI integration, complex operations
├── models/         # Mongoose schemas and data models
├── routes/         # Express route definitions
├── middleware/     # Auth, error handling, rate limiting
├── config/         # Database connection, app configuration
└── utils/          # Helper functions and utilities
```

**Key Patterns:**
- All controllers use `asyncHandler` wrapper for consistent error handling
- Authentication via JWT tokens stored in Authorization headers
- `AuthRequest` type extends Express Request with user context
- Express-validator for input validation
- Custom `AppError` class for standardized error responses

### Frontend Architecture

The frontend uses React with a feature-based organization:

```
frontend/src/
├── pages/          # Route-level components (Dashboard, Workouts, etc.)
├── components/     # Reusable UI components and Layout wrapper
├── services/       # API client services (axios-based)
├── store/          # Zustand stores for global state
└── utils/          # Helper functions and constants
```

**Key Patterns:**
- Zustand `authStore` manages authentication state and user data
- Protected routes via React Router v6 with conditional rendering
- API calls proxied through React dev server to backend port 5000
- Toast notifications via react-hot-toast
- Form handling with react-hook-form
- Dark mode toggle persisted in user preferences

### API Integration Flow

1. **Frontend Service** → Makes axios request with auth token
2. **Backend Middleware** → Validates JWT, attaches user to request
3. **Controller** → Validates input, calls service layer
4. **Service Layer** → Executes business logic, interacts with DB/OpenAI
5. **Response** → Standardized JSON with `success` flag and data

### OpenAI Integration

The AI features are centralized in the backend services layer:
- Chat endpoint maintains conversation context with message history
- Calorie estimation based on workout type and user metrics
- Personalized recommendations using user profile and activity data
- All OpenAI calls include error handling and fallback responses

## Database Schema

**Core Models:**
- `User`: Authentication, profile, preferences
- `Workout`: Exercises with sets/reps/weight tracking
- `Nutrition`: Meal logging with macronutrient data
- `Goal`: Fitness targets with progress tracking
- `AIConversation`: Chat history for context persistence

**Relationships:**
- All content models reference User via `userId` field
- Timestamps automatically added via Mongoose
- Soft delete pattern available for data retention

## Authentication Flow

1. **Registration/Login** → Returns JWT token
2. **Token Storage** → Frontend stores in localStorage/memory
3. **API Requests** → Include `Authorization: Bearer <token>` header
4. **Backend Validation** → Middleware verifies token, attaches user
5. **Protected Routes** → Frontend redirects to login if no token

## Testing Strategy

### Backend Testing
```bash
# Run all tests
npm test

# Run specific test file
npm test -- auth.test.ts

# Watch mode
npm test -- --watch

# Coverage report
npm test -- --coverage
```

### Frontend Testing
```bash
# Interactive test runner
npm test

# Run all tests once
npm test -- --watchAll=false

# Test specific component
npm test -- Button.test.tsx
```

## Deployment Considerations

### Production Environment Variables
- `NODE_ENV=production` - Enables production optimizations
- `MONGODB_URI` - Use connection string with authentication
- `JWT_SECRET` - Strong, unique secret (not the default)
- `OPENAI_API_KEY` - Required for AI features
- `FRONTEND_URL` - Update CORS configuration

### Docker Deployment
- Services defined: mongodb, backend, frontend, redis (optional)
- Volumes persist MongoDB and Redis data
- Frontend served via Nginx on port 80 in container
- Backend exposed on port 5000
- MongoDB on standard port 27017

### Security Measures
- Helmet.js for security headers
- Rate limiting on API endpoints
- Password hashing with bcrypt
- Input validation with express-validator
- CORS configured for frontend URL only
- JWT tokens with expiration

## Common Development Tasks

### Adding a New API Endpoint
1. Define route in `backend/src/routes/[feature].routes.ts`
2. Create controller method in `backend/src/controllers/`
3. Add service logic if needed in `backend/src/services/`
4. Include auth middleware if protected: `authMiddleware`
5. Add validation rules with express-validator
6. Update frontend service in `frontend/src/services/`

### Adding a New Page
1. Create component in `frontend/src/pages/`
2. Add route in `frontend/src/App.tsx`
3. Add navigation link in Layout component
4. Create API service if needed
5. Consider adding to Zustand store for shared state

### Modifying Database Schema
1. Update Mongoose model in `backend/src/models/`
2. Update TypeScript interfaces
3. Consider migration strategy for existing data
4. Update validation in controllers
5. Update frontend types to match