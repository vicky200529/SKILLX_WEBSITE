# SKILLX Frontend

AI-powered language learning and translation platform frontend built with React.js.

## Tech Stack

- **React 19** with Vite
- **Tailwind CSS v4** for styling
- **Framer Motion** for animations
- **React Router DOM v7** for routing
- **React Hook Form** for forms
- **Axios** for API requests
- **Lucide React** for icons
- **Context API** for state management

## Project Structure

```
frontend/
├── public/
├── src/
│   ├── assets/          # Static assets
│   ├── components/      # Reusable UI components
│   ├── context/         # Context API providers
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Page layouts
│   ├── pages/           # Route pages
│   ├── routes/          # Route configuration
│   ├── services/        # API service layer
│   ├── styles/          # Global styles
│   └── utils/           # Utility functions
├── .env                 # Environment variables
├── vercel.json          # Vercel deployment config
└── vite.config.js       # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Environment Variables

Create a `.env` file in the `frontend` root:

```env
VITE_API_BASE_URL=https://your-render-backend-url.onrender.com
```

## Available Routes

| Path               | Description            | Auth Required |
|--------------------|------------------------|---------------|
| `/`                | Landing Page           | No            |
| `/login`           | Login                  | No            |
| `/register`        | Register               | No            |
| `/forgot-password` | Forgot Password        | No            |
| `/dashboard`       | Dashboard Overview     | Yes           |
| `/translate`       | Translation Module     | Yes           |
| `/history`         | Translation History    | Yes           |
| `/learning`        | Learning Courses       | Yes           |
| `/profile`         | User Profile           | Yes           |
| `/settings`        | User Settings          | Yes           |

## API Services

All API services are pre-configured in `src/services/`:

- `api.js` - Axios instance with interceptors
- `authService.js` - Authentication endpoints
- `translationService.js` - Translation endpoints
- `userService.js` - User management endpoints
- `historyService.js` - Translation history endpoints
- `analyticsService.js` - Analytics endpoints

## Deployment

The frontend is configured for Vercel deployment:

1. Connect your GitHub repository to Vercel
2. Set root directory to `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variable: `VITE_API_BASE_URL`
