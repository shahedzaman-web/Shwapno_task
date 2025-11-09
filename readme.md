# Shwapno Project Documentation

## Project Overview

Shwapno is a full-stack mobile application built with React Native (Expo) and Node.js/Express. The project consists of a TypeScript-based backend API and a cross-platform mobile frontend.

## Tools & Libraries Explanation

### Backend

#### Core Framework

* **Express.js** - Minimal and flexible Node.js web application framework for building robust REST APIs
* **TypeScript** - Provides static typing, enhanced IDE support, and better code maintainability

#### Database & Security

* **Mongoose** - Elegant MongoDB object modeling with built-in type casting, validation, and query building
* **bcryptjs** - Secure password hashing to protect user credentials
* **jsonwebtoken** - Implementation of JSON Web Tokens for stateless authentication
* **Helmet** - Security middleware that sets various HTTP headers to protect against common vulnerabilities
* **CORS** - Enable Cross-Origin Resource Sharing for frontend-backend communication

#### Development Tools

* **tsx** - TypeScript execution environment with hot reloading for development
* **TypeScript Compiler** - Transpiles TypeScript to JavaScript for production

### Frontend (`frontend`)

#### Core Framework

* **Expo** - React Native framework that simplifies cross-platform mobile development
* **Expo Router** - File-based routing system inspired by Next.js for intuitive navigation
* **TypeScript** - Type safety throughout the React Native application

#### UI & Navigation

* **React Navigation** - Complete routing and navigation solution for React Native apps
* **@expo/vector-icons** - Comprehensive icon library with both iOS and Android support
* **react-native-svg** - SVG rendering for custom graphics and icons
* **react-native-gesture-handler** - Native-driven gesture management for smooth interactions

#### Productivity Features

* **@intechnity/react-native-kanban-board** - Interactive Kanban board component for task management
* **expo-camera** - Barcode and QR code scanning capabilities
* **expo-haptics** - Tactile feedback for enhanced user experience
* **react-native-reanimated** - Smooth animations and transitions

#### State & Storage

* **Axios** - Promise-based HTTP client for making API requests
* **@react-native-async-storage** - Persistent local storage solution

## Setup Instructions

### Prerequisites

Ensure you have the following installed on your development machine:

* **Node.js** (version 18 or higher)
* **MongoDB** (local installation or MongoDB Atlas account)
* **Expo CLI** (`npm install -g expo-cli`)
* **iOS Simulator** (Mac only) or **Android Studio** with emulator
* **Git** for version control

### Backend Setup

#### 1. Clone and Install Dependencies

**bash**

```
# Clone the repository
git clone <repository-url>
cd backend

# Install dependencies
npm install
```

#### 2. Environment Configuration

**bash**

```
# Copy environment template
cp .env.example .env
```

Edit the `.env` file with your configuration:

**env**

```
MONGODB_URI=mongodb://localhost:27017/shwapno
JWT_SECRET=your-super-secret-jwt-key-here
PORT=3001
NODE_ENV=development
```

#### 3. Database Setup

**Option A: Local MongoDB**

**bash**

```
# Start MongoDB service (varies by OS)
mongod
```

**Option B: MongoDB Atlas**

* Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
* Create a cluster and get connection string
* Update `MONGODB_URI` in your `.env` file

#### 4. Start Development Server

**bash**

```
# Development mode with hot reload
npm start

# Or build and run production
npm run build
npm run prod
```

The backend API will be available at `http://localhost:3001`

### Frontend Setup

#### 1. Navigate to Frontend Directory

**bash**

```
cd ../frontend
```

#### 2. Install Dependencies

**bash**

```
npm install
```

#### 3. Configure API Endpoint

Create or modify `app.config.js`:

**javascript**

```
export default {
  expo: {
    name: "Shwapno",
    slug: "shwapno",
    version: "1.0.0",
    orientation: "portrait",
    // ... other config
    extra: {
      API_URL: process.env.API_URL || 'http://localhost:3001',
    },
  },
};
```

#### 4. Start Development Server

**bash**

```
# Start Expo development server
npm start

# Platform-specific commands
npm run android    # Android emulator
npm run ios        # iOS simulator (Mac only)
npm run web        # Web browser version
```

## Testing the Live Version

### Option 1: Expo Go App (Recommended for Quick Testing)

1. **Install Expo Go** on your mobile device:
   * [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   * [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
2. **Scan QR Code**:
   * Run `npm start` in the frontend directory
   * Scan the QR code displayed in terminal with Expo Go app
   * The app will load on your device

### Option 2: Development Build (Full Features)

**bash**

```
# Create development build for testing
expo build:android
# or
expo build:ios
```

### Option 3: Web Version (Quick Preview)

**bash**

```
npm run web
```

Open browser at `http://localhost:19006`

### Option 4: Simulator/Emulator

**iOS Simulator (Mac only):**

**bash**

```
npm run ios
```

**Android Emulator:**

* Ensure Android Studio and emulator are set up

**bash**

```
npm run android
```

## Troubleshooting

### Common Backend Issues

1. **MongoDB Connection Error**
   * Verify MongoDB is running
   * Check `MONGODB_URI` in `.env` file
   * Ensure network connectivity for cloud databases
2. **Port Already in Use**
   * Change `PORT` in `.env` file
   * Or kill process using port: `npx kill-port 3001`

### Common Frontend Issues

1. **Expo Connection Problems**
   * Ensure device and computer are on same network
   * Check firewall settings
   * Try using tunnel: `expo start --tunnel`
2. **API Connection Failed**
   * Verify backend server is running
   * Check `API_URL` configuration
   * Ensure CORS is properly configured in backend

## Project Structure

**text**

```
backend/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── index.ts
├── package.json
└── tsconfig.json

frontend/
├── app/
│   ├── (tabs)/
│   ├── _layout.tsx
│   └── ...
├── components/
├── constants/
├── hooks/
└── package.json
```

## Development Workflow

1. **Start Backend**: `cd shwapno_backend && npm start`
2. **Start Frontend**: `cd frontend && npm start`
3. **Test on Device**: Scan QR code with Expo Go
4. **Make Changes**: Files auto-reload for development

This setup provides a robust development environment for building and testing the Shwapno mobile application with a secure, scalable backend API.
