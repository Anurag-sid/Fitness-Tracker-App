# 🏋️ FitTracker - AI-Powered Fitness Tracking Application

A modern, comprehensive fitness tracking web application with AI-powered insights, personalized recommendations, and real-time progress monitoring.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.2.0-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.2.2-3178C6.svg)

## 🌟 Features

### Core Functionality
- **📊 Comprehensive Dashboard** - Real-time overview of fitness metrics, progress, and activities
- **💪 Workout Tracking** - Log exercises with sets, reps, weight, and duration
- **🥗 Nutrition Logging** - Track meals with calorie and macronutrient breakdown
- **🎯 Goal Setting & Progress** - Set and monitor fitness goals with milestone tracking
- **📈 Data Visualization** - Interactive charts for progress tracking using Chart.js

### AI-Powered Features
- **🤖 AI Assistant** - GPT-4 powered fitness coach providing personalized advice
- **🔥 Calorie Estimation** - AI-based calorie burn calculations for workouts
- **💡 Smart Recommendations** - Personalized workout and nutrition suggestions
- **💬 Conversational Interface** - Chat with AI for fitness guidance with memory support

### User Experience
- **🔐 Secure Authentication** - JWT-based auth system with encrypted passwords
- **🌓 Dark/Light Mode** - Toggleable theme for comfortable viewing
- **📱 Responsive Design** - Mobile-first approach with Tailwind CSS
- **⚡ Real-time Updates** - Live data synchronization across the platform

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- MongoDB (local or cloud instance)
- OpenAI API key for AI features
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/fitness-tracker-app.git
cd fitness-tracker-app
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
npm start
```

4. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🐳 Docker Deployment

Deploy the entire stack with Docker Compose:

```bash
# Build and start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Zustand** - State management
- **Chart.js** - Data visualization
- **React Router v6** - Navigation
- **React Hook Form** - Form handling
- **Axios** - HTTP client

### Backend
- **Node.js & Express** - Server framework
- **TypeScript** - Type safety
- **MongoDB & Mongoose** - Database & ODM
- **JWT** - Authentication
- **OpenAI API** - AI integration
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation
- **Helmet & CORS** - Security

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Reverse proxy
- **GitHub Actions** - CI/CD (optional)

## 📁 Project Structure

```
fitness-tracker-app/
├── frontend/                 # React frontend application
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # Zustand stores
│   │   └── utils/          # Utility functions
│   ├── Dockerfile
│   └── package.json
├── backend/                 # Express backend API
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Custom middleware
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── utils/          # Helper functions
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml       # Docker orchestration
└── README.md               # Documentation
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/fitness-tracker

# Authentication
JWT_SECRET=your-secret-key-here

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PATCH /api/auth/profile` - Update profile

### Workout Endpoints
- `GET /api/workouts` - Get all workouts
- `POST /api/workouts` - Create new workout
- `GET /api/workouts/:id` - Get specific workout
- `PUT /api/workouts/:id` - Update workout
- `DELETE /api/workouts/:id` - Delete workout

### Nutrition Endpoints
- `GET /api/nutrition` - Get nutrition logs
- `POST /api/nutrition` - Log meal
- `GET /api/nutrition/daily` - Get daily summary

### Goal Endpoints
- `GET /api/goals` - Get all goals
- `POST /api/goals` - Create new goal
- `PUT /api/goals/:id` - Update goal progress

### AI Endpoints
- `POST /api/ai/chat` - Chat with AI assistant
- `POST /api/ai/calories` - Estimate workout calories
- `GET /api/ai/recommendations` - Get personalized recommendations

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📈 Future Enhancements

- [ ] Social features (friends, challenges)
- [ ] Wearable device integration
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Video workout tutorials
- [ ] Meal planning with recipes
- [ ] Progress photo tracking
- [ ] Export data functionality
- [ ] Multi-language support
- [ ] Voice command integration

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- React and Node.js communities
- Chart.js for visualization
- Tailwind CSS for styling
- All contributors and supporters

## 📞 Support

For support, email support@fittracker.com or open an issue on GitHub.

---

**Built with ❤️ for fitness enthusiasts by developers who care about health**