# Theme Change Demo - 2025-11-23

## PolicyCortex Landing Page with Synthwave Theme

This repository contains the landing page implementation for PolicyCortex featuring a modern synthwave-inspired dark theme with a clean white login section.

### Date Created
November 23, 2025

### Features

#### Design Elements
- **Two-tone split layout**: Dark synthwave purple (2/3) for content, clean white (1/3) for login
- **Futuristic minimalist aesthetic**: Clean, elegant, simplistic design
- **Glass morphism effects**: Subtle transparency and blur on stat cards
- **Gradient animations**: Pulsing orbs and floating particles
- **Responsive design**: Mobile-first with fluid viewport units

#### Technical Implementation
- **React/Next.js 14**: Modern React with App Router
- **TypeScript**: Full type safety
- **Auth0 Integration**: Secure authentication with Auth0 React SDK
- **Tailwind CSS**: Utility-first styling with custom synthwave colors
- **Lucide Icons**: Modern icon library

### Theme Colors

```css
/* Synthwave Color Palette */
--synthwave-purple-dark: #241b2f
--synthwave-purple-card: #2a1f3d
--synthwave-purple-muted: #3d2f52
--synthwave-cyan: #00ffff
--synthwave-pink: #ff006e
--synthwave-yellow: #ffb700
--synthwave-green: #00ff41
```

### Key Components

1. **Hero Section (Left 2/3)**
   - PolicyCortex branding with logo
   - "Your Autonomous Cloud Engineer" headline
   - Value proposition messaging
   - Stats grid with hover effects
   - Security compliance badges

2. **Login Section (Right 1/3)**
   - Clean white background
   - Minimalist "Welcome" header
   - Auth0 authentication button
   - Secure authentication divider
   - Demo environment indicator

### Authentication Flow

The landing page uses Auth0 for authentication with the following flow:
1. User clicks "Sign in with Auth0"
2. Redirected to Auth0 Universal Login
3. After successful authentication, redirected to `/executive` dashboard
4. If already authenticated, automatically redirected to dashboard

### Files Included

- `LandingPage.tsx` - Main landing page component
- `synthwave-theme.css` - Theme styles and color definitions
- `README.md` - This documentation file

### Usage

```tsx
import LandingPage from './LandingPage';

// In your Next.js app
export default function HomePage() {
  return <LandingPage />;
}
```

### Environment Variables Required

```env
NEXT_PUBLIC_AUTH0_DOMAIN=your-domain.auth0.com
NEXT_PUBLIC_AUTH0_CLIENT_ID=your-client-id
NEXT_PUBLIC_AUTH0_REDIRECT_URI=http://localhost:3000
```

### Design Philosophy

- **Less is more**: Minimal elements with maximum impact
- **Clear visual hierarchy**: Content takes precedence
- **Subtle interactions**: Smooth animations without being overwhelming
- **Professional aesthetic**: Enterprise-ready appearance
- **Accessibility first**: High contrast, clear typography

### Responsive Breakpoints

- Mobile: < 768px (stacked layout)
- Tablet: 768px - 1024px
- Desktop: > 1024px (2/3 - 1/3 split)

### Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### License

© 2025 PolicyCortex. All rights reserved.

---

Created as part of the PolicyCortex platform theme redesign initiative.