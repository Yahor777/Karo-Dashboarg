# Karo Dashboard

A complete, production-ready personal dashboard application built with React, TypeScript, and modern web technologies.

## 🚀 Features

### Core Features
- **Modern UI/UX**: Clean, minimalist design with smooth animations
- **Dark/Light Mode**: Fully functional theme switcher with localStorage persistence
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Command Palette**: Quick navigation with keyboard shortcuts (⌘K / Ctrl+K)
- **Notification Center**: Manage notifications with read/unread states

### Pages & Modules

#### Main
- **Dashboard**: Overview with stats, activity feed, and quick insights
- **Tasks Kanban**: Kanban board for project management with drag-and-drop functionality
- **Analytics**: Data visualization with charts and graphs using Recharts

#### Tools
- **CS2 Tracker**: Track Counter-Strike 2 match performance and statistics
- **OLX Search**: Advanced marketplace search with filters
- **PC Builder**: Configure custom PC builds with real-time pricing
- **AI Assistant**: Chat interface with OpenRouter/custom AI integration
- **Python Learning**: Interactive learning path with lessons and code playground
- **Gallery**: Image gallery with filtering and search capabilities

#### System
- **Import/Export**: Backup and restore dashboard data as JSON
- **Settings**: Comprehensive settings for appearance and AI configuration

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: lucide-react
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Notifications**: Sonner
- **Command Palette**: cmdk

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization

### Theme Configuration
The app supports full theme customization through the Settings page:
- **Theme**: Light/Dark mode
- **Accent Color**: Choose from blue, violet, teal, or amber
- **Font Style**: Sans serif, serif, or monospace

### AI Integration
Configure AI assistant in Settings:
1. Select provider (OpenRouter or Custom)
2. Enter API key
3. Choose your preferred model
4. Optionally customize the system prompt

## 🗂️ Project Structure

```
src/
├── components/
│   ├── pages/           # Page components
│   │   ├── Dashboard.tsx
│   │   ├── TasksKanban.tsx
│   │   ├── Analytics.tsx
│   │   ├── CS2Tracker.tsx
│   │   ├── OLXSearch.tsx
│   │   ├── PCBuilder.tsx
│   │   ├── AIAssistant.tsx
│   │   ├── PythonLearning.tsx
│   │   ├── Gallery.tsx
│   │   ├── ImportExport.tsx
│   │   └── Settings.tsx
│   ├── ui/              # shadcn/ui components
│   ├── Header.tsx       # Top navigation header
│   ├── Sidebar.tsx      # Side navigation menu
│   └── CommandPalette.tsx # Quick search/navigation
├── lib/
│   ├── ai-settings.ts   # AI integration logic
│   └── utils.ts         # Utility functions
├── styles/
│   └── globals.css      # Global styles and CSS variables
├── App.tsx              # Main app shell
└── main.tsx             # Entry point
```

## 🔑 Key Features Explained

### State Management
- Uses React hooks (useState, useEffect, useMemo) for local state
- localStorage for persistence of theme, settings, and user data
- No external state management library needed

### Routing
- Simple client-side routing without React Router
- State-based page switching for better control
- Persistent page state across sessions

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on desktop
- Hamburger menu on mobile
- Adaptive layouts for all screen sizes

### Accessibility
- Semantic HTML
- Keyboard navigation support
- ARIA labels where appropriate
- Focus management

## 🌟 Usage Tips

### Keyboard Shortcuts
- `⌘K` / `Ctrl+K`: Open command palette
- `Enter`: Send message in AI Assistant (Shift+Enter for new line)

### Data Export/Import
1. Go to Import/Export page
2. Click "Export to JSON" to download your data
3. Upload or paste JSON to import data
4. Refresh page to see changes

### AI Assistant Setup
1. Navigate to Settings → AI tab
2. Choose OpenRouter (recommended) or Custom provider
3. Enter your API key (get one from [OpenRouter](https://openrouter.ai))
4. Select your preferred model
5. Save settings and start chatting!

## 📝 Development

### Adding New Pages
1. Create component in `src/components/pages/`
2. Add route to `pageComponents` in `App.tsx`
3. Add navigation item to `Sidebar.tsx`
4. Add to command palette in `CommandPalette.tsx`

### Customizing UI Components
All UI components are in `src/components/ui/` and can be customized using Tailwind CSS classes.

## 🚀 Deployment

Build the application and deploy the `dist` folder to any static hosting service:

```bash
npm run build
```

Deploy to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static file hosting

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ for the Karo Dashboard project

---

**Note**: This is a feature-complete application ready for production use. All core features are implemented and tested.
