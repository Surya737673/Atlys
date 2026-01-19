# Atlys Frontend Assignment

A modern, minimalist social feed application built with React, TypeScript, and Material UI.

## Features

- **Feed Page**: Landing page with post editor and feed of posts
- **Authentication**: Sign In and Sign Up pages with modal support
- **Post Management**: Create and view posts (authenticated users only)
- **Responsive Design**: Clean, modern UI with smooth animations

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Material UI (MUI)** - Component library and styling
- **React Router** - Navigation
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Test Accounts

The following test accounts are pre-configured:

- `demo@example.com` / `password123`
- `test@user.com` / `testpass`

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── AuthModal.tsx
│   ├── PostCard.tsx
│   └── PostEditor.tsx
├── context/          # React context providers
│   ├── AuthContext.tsx
│   └── PostContext.tsx
├── pages/            # Page components
│   ├── Feed.tsx
│   ├── SignIn.tsx
│   └── SignUp.tsx
├── types.ts          # TypeScript type definitions
├── App.tsx           # Main app component with routing
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## Features Implementation

### Authentication Flow
- Unauthenticated users see a modal when interacting with feed elements
- Users can sign in/sign up from dedicated pages or the modal
- Authentication state persists in localStorage

### Feed Page
- Post editor with input field and publish button (functional)
- Other editor buttons show "Function not implemented" alert
- Published posts appear in the feed
- Existing post interactions show alert messages

### Animations
- Fade-in animations for modals and content
- Slide-up animations for modals
- Scale-in animations for forms
- Smooth transitions on interactive elements

## Deployment

This app can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repo and deploy
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **GitHub Pages**: Use the `dist` folder after building

## Notes

- No backend/API required - all data is stored in localStorage
- Simple and modular code structure for easy understanding
- TypeScript for type safety
- Material UI components for consistent, accessible UI
- Smooth animations and transitions throughout the app
