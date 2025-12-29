# @quizz-app/api

Shared API types and MSW mock handlers for the Quiz App.

## Features

- 📝 TypeScript types for all API endpoints
- 🎭 MSW (Mock Service Worker) handlers for local development
- 📱 Support for both web (Next.js) and native (React Native/Expo) platforms
- 🔐 Mock authentication system
- 🎮 Complete quiz, economy, gamification, and leaderboard endpoints

## Installation

This package is internal to the monorepo and doesn't need to be published.

```bash
# From the root of the monorepo
npm install
```

## Usage

### For React Native / Expo (Mobile App)

1. Add the package to your `package.json`:
```json
{
  "dependencies": {
    "@quizz-app/api": "*"
  }
}
```

2. Start MSW in your app's root file (`app/_layout.tsx`):

```tsx
import { useEffect } from 'react';

export default function RootLayout() {
  useEffect(() => {
    if (__DEV__) {
      // Start MSW for React Native
      import('@quizz-app/api').then(({ server }) => {
        server.listen({
          onUnhandledRequest: 'warn',
        });
        console.log('🎭 MSW Started for React Native');
      });
    }
  }, []);

  // ... rest of your layout
}
```

3. Set your API URL in `.env`:
```env
EXPO_PUBLIC_API_URL=http://localhost:3000
```

### For Next.js (Web App)

1. Add the package to your `package.json`:
```json
{
  "dependencies": {
    "@quizz-app/api": "*"
  }
}
```

2. Initialize the MSW service worker:
```bash
cd packages/app  # or wherever your Next.js app is
npx msw init public/ --save
```

3. Start MSW in your app (create `src/mocks/init.ts`):

```tsx
export async function initMocks() {
  if (typeof window === 'undefined') {
    // Server-side: use Node server
    const { server } = await import('@quizz-app/api/mocks/native');
    server.listen();
  } else {
    // Client-side: use browser worker
    const { worker } = await import('@quizz-app/api/mocks/browser');
    worker.start({
      onUnhandledRequest: 'warn',
    });
  }
}
```

4. Call it in your root layout or `_app.tsx`:

```tsx
import { useEffect } from 'react';
import { initMocks } from './mocks/init';

if (process.env.NODE_ENV === 'development') {
  initMocks();
}

export default function App({ Component, pageProps }) {
  // ... your app
}
```

5. Set your API URL in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login with email and password
- `POST /auth/refresh` - Refresh access token

### Quiz
- `POST /quiz/start` - Start a new quiz session
- `POST /quiz/sessions/:sessionId/answer` - Submit an answer
- `POST /quiz/sessions/:sessionId/complete` - Complete a quiz

### Economy
- `GET /economy/wallet` - Get user wallet info
- `GET /economy/lives` - Get user lives status
- `GET /economy/shop` - Get shop items
- `POST /economy/shop/purchase` - Purchase an item

### Gamification
- `GET /gamification/progress` - Get user progress and badges

### Leaderboard
- `GET /leaderboard?type=global|weekly&limit=100` - Get leaderboard

## Mock Data

The package includes realistic mock data for:
- Users and authentication
- Quiz questions and answers
- Shop items
- Badges and achievements
- Leaderboard rankings

## TypeScript Types

Import types directly:

```tsx
import type {
  AuthResponseDto,
  StartQuizResponseDto,
  WalletResponseDto
} from '@quizz-app/api';
```

## Development

The mock handlers maintain state in memory, so:
- Registered users persist during the session
- Quiz sessions are tracked
- User economy and progress are updated
- All changes are lost on app restart

This is perfect for frontend development without needing the backend running!
