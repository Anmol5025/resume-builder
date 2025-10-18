# Resume Ecosystem 🚀

A modern, AI-powered resume building platform built with Next.js 14, featuring beautiful UI components, mock authentication, and comprehensive resume management tools.

## ✨ Features

- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Mock Authentication**: Simple localStorage-based auth system
- **Resume Builder**: Interactive resume creation with multiple templates
- **Dashboard**: Comprehensive user dashboard with statistics
- **Profile Management**: User profile editing and management
- **Achievements Tracking**: Track courses, hackathons, projects, and certifications
- **Resume Preview**: Real-time resume preview and sharing
- **Responsive Design**: Works perfectly on all devices

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Fonts**: Inter (Google Fonts)
- **Authentication**: Mock localStorage-based system
- **State Management**: React useState/useEffect
- **TypeScript**: Full type safety

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd resume-ecosystem
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
resume-ecosystem/
├── app/                          # Next.js 14 App Router
│   ├── auth/                     # Authentication pages
│   │   ├── signin/               # Sign in page
│   │   └── signup/               # Sign up page
│   ├── dashboard/                # User dashboard
│   ├── profile/                  # User profile management
│   ├── achievements/             # Achievements tracking
│   ├── resume/                   # Resume management
│   │   ├── create/               # Resume creation
│   │   ├── preview/              # Resume preview
│   │   └── shared/[id]/          # Shared resume view
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles
├── components/                   # Reusable components
│   ├── auth/                     # Authentication components
│   │   └── ProtectedRoute.tsx    # Route protection
│   └── Navigation.tsx            # Main navigation
├── lib/                          # Utility libraries
│   ├── ai-resume-generator.ts    # AI resume generation
│   └── types.ts                  # TypeScript types
├── public/                       # Static assets
├── tailwind.config.js            # Tailwind configuration
├── next.config.js                # Next.js configuration
└── package.json                  # Dependencies
```

## 🔐 Authentication System

This project uses a **simple mock authentication system** for demonstration purposes:

- **Sign In**: Enter any email/password to create a session
- **Sign Up**: Register with name, email, password
- **Google Auth**: Mock Google authentication (demo purposes)
- **Session Storage**: Uses localStorage to maintain user sessions
- **Protected Routes**: Automatic redirection for unauthenticated users

### Authentication Flow

1. User enters credentials on sign-in page
2. User data is stored in localStorage
3. ProtectedRoute component checks for user data
4. Redirects to sign-in if no user found
5. Sign out clears localStorage and redirects home

## 🎨 UI Components

### Custom Components

- **Navigation**: Responsive navigation with user dropdown
- **ProtectedRoute**: Route protection wrapper
- **Cards**: Interactive card components with hover effects
- **Buttons**: Primary and secondary button styles
- **Forms**: Styled form inputs and validation

### Styling Features

- **Glass Morphism**: Modern glass effect components
- **Gradient Backgrounds**: Beautiful gradient overlays
- **Animations**: Smooth CSS animations and transitions
- **Responsive Design**: Mobile-first responsive layout
- **Dark Mode Ready**: Easy to extend with dark mode

## 📱 Pages Overview

### 🏠 Homepage (`/`)
- Hero section with call-to-action
- Feature showcase
- Responsive design with floating animations

### 🔐 Authentication (`/auth/signin`, `/auth/signup`)
- Clean, modern sign-in/sign-up forms
- Mock Google OAuth integration
- Form validation and error handling

### 📊 Dashboard (`/dashboard`)
- User statistics and metrics
- Resume management
- Quick actions panel
- Recent activity feed

### 👤 Profile (`/profile`)
- User profile editing
- Account settings
- Sign out functionality

### 🏆 Achievements (`/achievements`)
- Track courses, hackathons, projects
- Platform integration mockups (GitHub, LinkedIn, Coursera)
- Achievement statistics

### 📄 Resume Builder (`/resume/create`)
- Interactive resume creation
- Multiple templates
- Real-time preview
- Form validation

### 👁️ Resume Preview (`/resume/preview`)
- Professional resume layouts
- Print-ready formatting
- Share functionality

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Vercel will automatically deploy on every push

### Other Platforms

- **Netlify**: Connect GitHub repo and deploy
- **Railway**: Simple deployment with GitHub integration
- **Heroku**: Use Node.js buildpack

## 🔧 Customization

### Adding New Pages

1. Create new page in `app/` directory
2. Add navigation link in `components/Navigation.tsx`
3. Wrap with `ProtectedRoute` if authentication required

### Styling Customization

- **Colors**: Update `tailwind.config.js` for custom color palette
- **Fonts**: Modify `app/layout.tsx` for different fonts
- **Components**: Edit `app/globals.css` for custom component styles

### Authentication

To replace mock auth with real authentication:

1. Install authentication library (NextAuth.js, Clerk, etc.)
2. Replace localStorage logic in components
3. Update ProtectedRoute component
4. Add proper API routes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Heroicons** for the beautiful icon set
- **Vercel** for seamless deployment platform

---

**Built with ❤️ using Next.js 14 and Tailwind CSS**