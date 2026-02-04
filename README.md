<div align="center">

# 🧠 DeepMind Frontend

### AI-Powered HR Platform for Mental Health & Employee Well-being

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)

🏆 **Winner - MutualHack 2025 by MAE Assurances & MAZAM**

[Live Demo](#) • [Backend Repository](#) • [Report Bug](#) • [Request Feature](#)

![DeepMind Banner](https://via.placeholder.com/1200x400/00D9FF/FFFFFF?text=DeepMind+AI+HR+Platform)

</div>

---

## 📑 Table of Contents

- [About The Project](#-about-the-project)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Components](#-components)
- [API Integration](#-api-integration)
- [Deployment](#-deployment)
- [Team](#-team)
- [Acknowledgments](#-acknowledgments)
- [License](#-license)

---

## 🎯 About The Project

**DeepMind** is a revolutionary AI-powered HR platform designed to transform workplace mental health management and employee well-being. Developed during the MutualHack 2025 hackathon and awarded **first place** by MAE Assurances and MAZAM, DeepMind provides a centralized management system that combines cutting-edge AI technology with scientifically validated psychometric tools.

### 🏆 Achievement

This project won **1st Prize** at **MutualHack 2025**, organized by:
- 🏢 **MAE Assurances** (MAE 2.0 Initiative)
- 🤝 **MAZAM** (Technology Partner)

**Event:** 48-hour hackathon focused on innovative HR solutions  
**Date:** May 2025  
**Team:** Bechir Karmeni, Abir TABARKI, Riadh Zekri

### 🎯 Problem Statement

Modern workplaces face significant challenges:
- 📈 **Rising Mental Health Issues**: 1 in 4 employees experience mental health problems
- 💼 **Low Employee Engagement**: Poor mental health leads to decreased productivity
- 🔍 **Lack of Early Detection**: Mental health issues often go unnoticed until crisis
- 📊 **Insufficient Support Systems**: Traditional HR lacks tools for proactive mental health management
- 💰 **High Organizational Costs**: Mental health issues cost businesses billions annually

### 💡 Our Solution

DeepMind addresses these challenges through:

1. **AI-Powered Risk Assessment** - Early detection of mental health concerns
2. **Scientifically Validated Tools** - Evidence-based psychometric assessments
3. **Centralized Platform** - Single hub for all employee well-being initiatives
4. **Data-Driven Insights** - Analytics to support HR decision-making
5. **Privacy-First Design** - Confidential and secure employee data handling

---

## ✨ Key Features

### 🧠 Core Functionality

#### 1. **AI-Powered Mental Health Assessment**
- 🤖 Machine learning algorithms for stress and burnout detection
- 📊 Real-time risk scoring and analysis
- 🎯 Personalized well-being recommendations
- 📈 Longitudinal tracking of mental health trends

#### 2. **Scientifically Validated Psychometric Tools**
- ✅ **PHQ-9** (Patient Health Questionnaire) - Depression screening
- ✅ **GAD-7** (Generalized Anxiety Disorder) - Anxiety assessment  
- ✅ **Burnout Assessment Tool** - Job-related stress evaluation
- ✅ **Work-Life Balance Index** - Quality of life measurement
- ✅ **Emotional Intelligence Assessment** - EQ evaluation

#### 3. **Employee Dashboard**
- 📱 Intuitive, user-friendly interface
- 🎨 Personalized health insights
- 📊 Visual progress tracking
- 🎯 Goal setting and achievement monitoring
- 🔔 Wellness reminders and notifications

#### 4. **HR Management Console**
- 👥 Aggregate employee well-being analytics
- 📈 Department-wise health trends
- 🚨 Risk alert system for critical cases
- 📋 Intervention tracking and management
- 📊 ROI analysis and reporting

#### 5. **Privacy & Security**
- 🔒 End-to-end encryption
- 🛡️ GDPR compliant data handling
- 👁️ Anonymized aggregate reporting
- 🔐 Role-based access control
- 📜 Audit trails for all data access

#### 6. **Intervention & Support**
- 💬 Anonymous helpline integration
- 📚 Resource library (articles, videos, exercises)
- 🧘 Guided meditation and mindfulness tools
- 🗓️ Appointment scheduling with counselors
- 🤝 Peer support community (optional)

---

## 🛠️ Technology Stack

### Frontend Technologies

```javascript
{
  "framework": "React 18.3",
  "build_tool": "Vite 6.0",
  "language": "JavaScript (ES6+)",
  "styling": "CSS3 with Custom Properties",
  "state_management": "React Hooks (useState, useEffect, useContext)",
  "routing": "React Router v6",
  "http_client": "Axios",
  "charts": "Chart.js / Recharts",
  "ui_components": "Custom + Material-UI (optional)",
  "form_handling": "React Hook Form",
  "validation": "Yup / Zod"
}
```

### Development Tools

- 📦 **Package Manager**: npm / yarn
- 🔧 **Linting**: ESLint
- 🎨 **Code Formatting**: Prettier
- 🧪 **Testing**: Jest + React Testing Library
- 🔍 **Version Control**: Git + GitHub

### Backend Integration

- 🌐 **API**: RESTful API
- 🔐 **Authentication**: JWT (JSON Web Tokens)
- 📊 **Database**: PostgreSQL / MongoDB (Backend)
- 🤖 **AI/ML**: Python FastAPI backend with scikit-learn / TensorFlow

---

## 🏗️ Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    DeepMind Frontend                         │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │              │  │              │  │              │    │
│  │  Employee    │  │   HR Admin   │  │  Analytics   │    │
│  │  Dashboard   │  │   Console    │  │  Dashboard   │    │
│  │              │  │              │  │              │    │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘    │
│         │                 │                  │             │
│         └─────────────────┼──────────────────┘             │
│                           │                                 │
└───────────────────────────┼─────────────────────────────────┘
                            │
                            ▼
                   ┌─────────────────┐
                   │   API Gateway    │
                   │   (Backend)      │
                   └────────┬─────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐  ┌────────────────┐  ┌──────────────┐
│   Auth        │  │   AI/ML        │  │  Database    │
│   Service     │  │   Engine       │  │  (Postgres)  │
└───────────────┘  └────────────────┘  └──────────────┘
```

### Component Architecture

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Shared components (Button, Input, Card)
│   ├── employee/       # Employee-specific components
│   ├── hr/            # HR admin components
│   └── analytics/      # Analytics/charts components
│
├── pages/              # Page-level components
│   ├── Dashboard/      # Main dashboard
│   ├── Assessment/     # Psychometric assessments
│   ├── Profile/        # User profile
│   └── Reports/        # Analytics reports
│
├── services/           # API integration
│   ├── api.js         # Axios instance configuration
│   ├── auth.service.js # Authentication
│   └── data.service.js # Data fetching
│
├── context/            # React Context for state
│   ├── AuthContext.jsx
│   └── DataContext.jsx
│
├── hooks/              # Custom React hooks
│   ├── useAuth.js
│   └── useFetch.js
│
├── utils/              # Utility functions
│   ├── validation.js
│   └── helpers.js
│
└── styles/             # Global styles
    ├── variables.css
    └── global.css
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0 or higher)
- **npm** (v9.0 or higher) or **yarn** (v1.22 or higher)
- **Git**

```bash
# Check Node.js version
node --version

# Check npm version
npm --version
```

### Installation

#### 1. Clone the Repository

```bash
# Clone the repository
git clone https://github.com/Bechir-karmeni/Deepmind-Frontend.git

# Navigate to project directory
cd Deepmind-Frontend
```

#### 2. Install Dependencies

```bash
# Using npm
npm install

# OR using yarn
yarn install
```

#### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
# Copy the example environment file
cp .env.example .env
```

#### 4. Configure Environment Variables

Edit the `.env` file with your configuration:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8000/api
VITE_API_TIMEOUT=30000

# Authentication
VITE_JWT_SECRET=your-secret-key-here
VITE_TOKEN_EXPIRY=3600

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_NOTIFICATIONS=true

# Environment
VITE_ENV=development
```

#### 5. Start Development Server

```bash
# Using npm
npm run dev

# OR using yarn
yarn dev
```

The application will open at `http://localhost:5173`

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_API_BASE_URL` | Backend API endpoint | `http://localhost:8000/api` | ✅ Yes |
| `VITE_API_TIMEOUT` | API request timeout (ms) | `30000` | ❌ No |
| `VITE_JWT_SECRET` | JWT secret for token validation | - | ✅ Yes |
| `VITE_TOKEN_EXPIRY` | Token expiration time (seconds) | `3600` | ❌ No |
| `VITE_ENABLE_ANALYTICS` | Enable analytics tracking | `true` | ❌ No |
| `VITE_ENABLE_NOTIFICATIONS` | Enable push notifications | `true` | ❌ No |
| `VITE_ENV` | Environment (development/production) | `development` | ✅ Yes |

---

## 💻 Usage

### Running the Application

#### Development Mode

```bash
# Start development server with hot reload
npm run dev

# Development server runs on http://localhost:5173
```

#### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

#### Linting & Code Quality

```bash
# Run ESLint
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format code with Prettier
npm run format
```

### User Roles & Access

#### 👤 Employee Role

**Login:** `employee@company.com` / `password123`

**Access:**
- ✅ Personal mental health dashboard
- ✅ Complete psychometric assessments
- ✅ View personalized insights and recommendations
- ✅ Track well-being progress over time
- ✅ Access mental health resources
- ✅ Schedule counseling appointments
- ❌ No access to other employees' data

#### 👥 HR Admin Role

**Login:** `hradmin@company.com` / `admin123`

**Access:**
- ✅ Organization-wide analytics dashboard
- ✅ Department-level mental health trends
- ✅ Risk assessment alerts
- ✅ Employee support tracking
- ✅ Generate reports and insights
- ✅ Manage intervention programs
- ✅ Anonymized aggregate data only

#### 🔐 Super Admin Role

**Login:** `superadmin@company.com` / `superadmin123`

**Access:**
- ✅ All HR Admin features
- ✅ User management
- ✅ System configuration
- ✅ Audit logs
- ✅ Data export capabilities

---

## 📁 Project Structure

```
Deepmind-Frontend/
│
├── public/                      # Static assets
│   ├── favicon.ico
│   ├── logo.png
│   └── assets/
│       ├── images/
│       └── icons/
│
├── src/                         # Source code
│   │
│   ├── assets/                  # Project assets
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── components/              # React components
│   │   │
│   │   ├── common/              # Reusable components
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   └── Button.css
│   │   │   ├── Input/
│   │   │   ├── Card/
│   │   │   ├── Modal/
│   │   │   ├── Spinner/
│   │   │   └── Navbar/
│   │   │
│   │   ├── employee/            # Employee-specific
│   │   │   ├── EmployeeDashboard/
│   │   │   ├── AssessmentForm/
│   │   │   ├── WellbeingScore/
│   │   │   ├── ProgressChart/
│   │   │   └── ResourceLibrary/
│   │   │
│   │   ├── hr/                  # HR admin components
│   │   │   ├── HRDashboard/
│   │   │   ├── AnalyticsSummary/
│   │   │   ├── RiskAlerts/
│   │   │   ├── DepartmentView/
│   │   │   └── InterventionTracker/
│   │   │
│   │   └── analytics/           # Charts & visualizations
│   │       ├── LineChart/
│   │       ├── BarChart/
│   │       ├── PieChart/
│   │       └── HeatMap/
│   │
│   ├── pages/                   # Page components
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │   ├── Login/
│   │   ├── Dashboard/
│   │   ├── Assessment/
│   │   ├── Profile/
│   │   ├── Reports/
│   │   └── Settings/
│   │
│   ├── context/                 # React Context API
│   │   ├── AuthContext.jsx      # Authentication state
│   │   ├── DataContext.jsx      # Global data state
│   │   └── ThemeContext.jsx     # Theme/UI preferences
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── useAuth.js          # Authentication hook
│   │   ├── useFetch.js         # Data fetching hook
│   │   ├── useLocalStorage.js  # Local storage hook
│   │   └── useDebounce.js      # Debouncing hook
│   │
│   ├── services/                # API services
│   │   ├── api.js              # Axios instance
│   │   ├── auth.service.js     # Auth API calls
│   │   ├── user.service.js     # User management
│   │   ├── assessment.service.js # Assessment APIs
│   │   └── analytics.service.js  # Analytics APIs
│   │
│   ├── utils/                   # Utility functions
│   │   ├── validation.js       # Form validation
│   │   ├── helpers.js          # Helper functions
│   │   ├── constants.js        # App constants
│   │   └── formatters.js       # Data formatters
│   │
│   ├── styles/                  # Global styles
│   │   ├── variables.css       # CSS variables
│   │   ├── global.css          # Global styles
│   │   └── animations.css      # Animations
│   │
│   ├── App.jsx                  # Main App component
│   ├── App.css                  # App styles
│   ├── main.jsx                 # Entry point
│   └── router.jsx               # React Router config
│
├── .env                         # Environment variables
├── .env.example                 # Example env file
├── .gitignore                   # Git ignore rules
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── package-lock.json            # Dependency lock file
├── vite.config.js               # Vite configuration
├── README.md                    # Project documentation
└── LICENSE                      # License file
```

---

## 🧩 Components

### Common Components

#### Button Component

```jsx
// src/components/common/Button/Button.jsx
import React from 'react';
import './Button.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  onClick,
  disabled = false,
  loading = false 
}) => {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? <span className="spinner"></span> : children}
    </button>
  );
};

export default Button;
```

#### Card Component

```jsx
// src/components/common/Card/Card.jsx
import React from 'react';
import './Card.css';

const Card = ({ title, children, footer }) => {
  return (
    <div className="card">
      {title && <div className="card-header">{title}</div>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

export default Card;
```

### Employee Components

#### Employee Dashboard

```jsx
// src/components/employee/EmployeeDashboard/EmployeeDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { getEmployeeData } from '../../../services/user.service';
import WellbeingScore from '../WellbeingScore/WellbeingScore';
import ProgressChart from '../ProgressChart/ProgressChart';
import './EmployeeDashboard.css';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getEmployeeData(user.id);
        setData(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user.id]);

  if (loading) return <div className="spinner">Loading...</div>;

  return (
    <div className="employee-dashboard">
      <h1>Welcome back, {user.name}!</h1>
      
      <div className="dashboard-grid">
        <WellbeingScore score={data.wellbeingScore} />
        <ProgressChart data={data.progressData} />
        {/* More components */}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
```

### HR Components

#### HR Dashboard

```jsx
// src/components/hr/HRDashboard/HRDashboard.jsx
import React, { useEffect, useState } from 'react';
import { getOrganizationAnalytics } from '../../../services/analytics.service';
import AnalyticsSummary from '../AnalyticsSummary/AnalyticsSummary';
import RiskAlerts from '../RiskAlerts/RiskAlerts';
import './HRDashboard.css';

const HRDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await getOrganizationAnalytics();
        setAnalytics(response.data);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) return <div className="spinner">Loading...</div>;

  return (
    <div className="hr-dashboard">
      <h1>HR Analytics Dashboard</h1>
      
      <AnalyticsSummary data={analytics.summary} />
      <RiskAlerts alerts={analytics.alerts} />
      {/* More components */}
    </div>
  );
};

export default HRDashboard;
```

---

## 🔌 API Integration

### API Service Configuration

```javascript
// src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 30000;

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken,
        });
        
        const { accessToken } = response.data;
        localStorage.setItem('accessToken', accessToken);
        
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout user
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
```

### Authentication Service

```javascript
// src/services/auth.service.js
import api from './api';

export const authService = {
  // Login
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  // Register
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Logout
  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  // Refresh token
  refreshToken: async (refreshToken) => {
    const response = await api.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  // Get current user
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};
```

### Assessment Service

```javascript
// src/services/assessment.service.js
import api from './api';

export const assessmentService = {
  // Get available assessments
  getAssessments: async () => {
    const response = await api.get('/assessments');
    return response.data;
  },

  // Get specific assessment
  getAssessmentById: async (id) => {
    const response = await api.get(`/assessments/${id}`);
    return response.data;
  },

  // Submit assessment
  submitAssessment: async (assessmentId, answers) => {
    const response = await api.post(`/assessments/${assessmentId}/submit`, {
      answers,
    });
    return response.data;
  },

  // Get assessment results
  getResults: async (submissionId) => {
    const response = await api.get(`/assessments/results/${submissionId}`);
    return response.data;
  },

  // Get assessment history
  getHistory: async (userId) => {
    const response = await api.get(`/assessments/history/${userId}`);
    return response.data;
  },
};
```

### API Endpoints

#### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/login` | User login | ❌ No |
| POST | `/api/auth/register` | User registration | ❌ No |
| POST | `/api/auth/logout` | User logout | ✅ Yes |
| POST | `/api/auth/refresh` | Refresh access token | ❌ No |
| GET | `/api/auth/me` | Get current user | ✅ Yes |

#### Assessment Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/assessments` | List all assessments | ✅ Yes |
| GET | `/api/assessments/:id` | Get assessment details | ✅ Yes |
| POST | `/api/assessments/:id/submit` | Submit assessment | ✅ Yes |
| GET | `/api/assessments/results/:id` | Get results | ✅ Yes |
| GET | `/api/assessments/history/:userId` | Get user history | ✅ Yes |

#### Analytics Endpoints

| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/api/analytics/organization` | Org-wide analytics | ✅ Yes | HR Admin |
| GET | `/api/analytics/department/:id` | Department analytics | ✅ Yes | HR Admin |
| GET | `/api/analytics/employee/:id` | Employee analytics | ✅ Yes | Employee |
| GET | `/api/analytics/trends` | Trend analysis | ✅ Yes | HR Admin |
| POST | `/api/analytics/export` | Export data | ✅ Yes | HR Admin |

---

## 🚢 Deployment

### Building for Production

```bash
# Install dependencies
npm install

# Create production build
npm run build

# Output will be in 'dist/' directory
```

### Deployment Options

#### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

**Configuration** (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "routes": [
    {
      "src": "/[^.]+",
      "dest": "/",
      "status": 200
    }
  ]
}
```

#### 2. Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy

# Production deployment
netlify deploy --prod
```

**Configuration** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### 3. Docker Deployment

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**Build & Run:**
```bash
# Build Docker image
docker build -t deepmind-frontend .

# Run container
docker run -p 80:80 deepmind-frontend
```

#### 4. AWS S3 + CloudFront

```bash
# Build the project
npm run build

# Install AWS CLI
pip install awscli

# Configure AWS
aws configure

# Sync to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

---

## 👥 Team

### MutualHack 2025 Team

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/Bechir-karmeni">
        <img src="https://github.com/Bechir-karmeni.png" width="100px;" alt="Bechir Karmeni"/><br />
        <sub><b>Bechir Karmeni</b></sub>
      </a><br />
      <sub>Full Stack Developer</sub><br />
      <sub>📧 bachirkarmeni@gmail.com</sub>
    </td>
    <td align="center">
      <a href="https://linkedin.com/in/abir-tabarki">
        <img src="https://via.placeholder.com/100" width="100px;" alt="Abir TABARKI"/><br />
        <sub><b>Abir TABARKI</b></sub>
      </a><br />
      <sub>AI/ML Engineer</sub><br />
      <sub>Data Science & Analytics</sub>
    </td>
    <td align="center">
      <a href="https://linkedin.com/in/riadh-zekri">
        <img src="https://via.placeholder.com/100" width="100px;" alt="Riadh Zekri"/><br />
        <sub><b>Dr. Riadh Zekri</b></sub>
      </a><br />
      <sub>Product Designer & UX</sub><br />
      <sub>Healthcare Domain Expert</sub>
    </td>
  </tr>
</table>

### Roles & Responsibilities

- **Bechir Karmeni** - Lead Developer, Frontend Architecture, API Integration
- **Abir TABARKI** - ML Model Development, Data Analysis, Backend Support
- **Dr. Riadh Zekri** - UX/UI Design, Healthcare Consultation, Product Strategy

---

## 🙏 Acknowledgments

### Organizers & Partners

- 🏢 **MAE Assurances** - Event organization and MAE 2.0 initiative
- 🤝 **MAZAM** - Technology partnership and platform support
- 📻 **Express FM** - Media coverage and promotion

### Special Thanks

- **Besma Ismail** (MAE) - Event coordination
- **Yasmin Kacem** - Mentorship and guidance
- **Dhia Ayari** - Technical support
- **Zarrouk Lassad** - Business insights
- **Karim Gharbi** - Innovation direction
- **Helmi JEBALI** - Leadership and vision

### Resources & Tools

- 🎨 **Design Inspiration**: Material Design, Dribbble
- 📚 **Documentation**: React, Vite, MDN Web Docs
- 🛠️ **Development Tools**: VS Code, GitHub, Postman
- 🧠 **AI/ML Resources**: scikit-learn, TensorFlow documentation
- 📊 **Research Papers**: WHO Mental Health Guidelines, NIMH Resources

### Media Coverage

- 📰 [Ilboursa - MAE Assurances célèbre les lauréats](https://lnkd.in/dFRViyS5)
- 📰 [Managers.tn - Mutualhack 2025 Article](https://lnkd.in/gvyAHPTW)
- 📰 [Managers.tn - MAE Announces 2nd Edition](https://lnkd.in/g_NivnS7)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Bechir Karmeni, Abir TABARKI, Riadh Zekri

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 📞 Contact & Support

### Get in Touch

- 📧 **Email**: bachirkarmeni@gmail.com
- 💼 **LinkedIn**: [linkedin.com/in/bechirkarmeni](https://linkedin.com/in/bechirkarmeni)
- 🐙 **GitHub**: [github.com/Bechir-karmeni](https://github.com/Bechir-karmeni)
- 🌐 **Portfolio**: [Your Portfolio URL]

### Report Issues

Found a bug or have a feature request? Please open an issue on GitHub:

[🐛 Report Bug](https://github.com/Bechir-karmeni/Deepmind-Frontend/issues/new?template=bug_report.md) | [✨ Request Feature](https://github.com/Bechir-karmeni/Deepmind-Frontend/issues/new?template=feature_request.md)

### Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

---

<div align="center">

### 🌟 If you find this project useful, please give it a star!

**Made with ❤️ by Team DeepMind**

**MutualHack 2025 - 1st Place Winners 🏆**

[⬆ Back to Top](#-deepmind-frontend)

</div>
