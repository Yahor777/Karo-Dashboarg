import * as React from 'react'
import { Toaster, toast } from 'sonner'
import { Menu, X } from 'lucide-react'

import { Header } from './components/Header'
import { Sidebar, type PageKey } from './components/Sidebar'
import { CommandPalette } from './components/CommandPalette'
import { Button } from './components/ui/button'

// Pages
import { Dashboard } from './components/pages/Dashboard'
import { TasksKanban } from './components/pages/TasksKanban'
import { Analytics } from './components/pages/Analytics'
import { CS2Tracker } from './components/pages/CS2Tracker'
import { OLXSearch } from './components/pages/OLXSearch'
import { PCBuilder } from './components/pages/PCBuilder'
import { AIAssistant } from './components/pages/AIAssistant'
import { PythonLearning } from './components/pages/PythonLearning'
import { Gallery } from './components/pages/Gallery'
import { ImportExport } from './components/pages/ImportExport'
import { Settings } from './components/pages/Settings'

interface Notification {
  id: string
  title: string
  message: string
  read: boolean
  timestamp: Date
}

function App() {
  // Theme management
  const [theme, setTheme] = React.useState<'light' | 'dark'>(() => {
    const stored = localStorage.getItem('theme')
    return (stored === 'dark' ? 'dark' : 'light')
  })

  // Page navigation
  const [currentPage, setCurrentPage] = React.useState<PageKey>(() => {
    const stored = localStorage.getItem('currentPage')
    return (stored as PageKey) || 'dashboard'
  })

  // Layout state
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = React.useState(false)

  // Notifications
  const [notifications, setNotifications] = React.useState<Notification[]>(() => {
    const stored = localStorage.getItem('notifications')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        return parsed.map((n: any) => ({
          ...n,
          timestamp: new Date(n.timestamp),
        }))
      } catch {
        return []
      }
    }
    return [
      {
        id: '1',
        title: 'Welcome to Karo Dashboard',
        message: 'Start exploring all the features and tools!',
        read: false,
        timestamp: new Date(),
      },
    ]
  })

  // Apply theme
  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  // Persist current page
  React.useEffect(() => {
    localStorage.setItem('currentPage', currentPage)
  }, [currentPage])

  // Persist notifications
  React.useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications))
  }, [notifications])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageKey)
    setMobileMenuOpen(false)
  }

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const clearAllNotifications = () => {
    setNotifications([])
  }

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'create-task':
        setCurrentPage('tasks')
        toast.success('Opening Tasks Kanban')
        break
      case 'toggle-theme':
        toggleTheme()
        toast.success(`Switched to ${theme === 'light' ? 'dark' : 'light'} mode`)
        break
    }
  }

  // Page components map
  const pageComponents: Record<PageKey, React.ReactNode> = {
    dashboard: <Dashboard />,
    tasks: <TasksKanban />,
    analytics: <Analytics />,
    cs2: <CS2Tracker />,
    olx: <OLXSearch />,
    'pc-builder': <PCBuilder />,
    'ai-assistant': <AIAssistant />,
    'python-learning': <PythonLearning />,
    gallery: <Gallery />,
    'import-export': <ImportExport />,
    settings: <Settings />,
  }

  return (
    <div className="relative flex h-screen overflow-hidden bg-background text-foreground">
      <Toaster position="top-right" richColors />

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop */}
      <div className="hidden md:block">
        <Sidebar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isCollapsed={sidebarCollapsed}
          onToggleCollapsed={() => setSidebarCollapsed((prev) => !prev)}
        />
      </div>

      {/* Sidebar - Mobile */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="relative h-full">
          <Sidebar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            isCollapsed={false}
            onToggleCollapsed={() => {}}
            isMobile
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile menu button */}
        <div className="flex items-center gap-2 border-b px-4 py-3 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <span className="text-lg font-semibold">Karo Dashboard</span>
        </div>

        {/* Header */}
        <Header
          theme={theme}
          onThemeToggle={toggleTheme}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onNavigate={handleNavigate}
          notifications={notifications}
          onMarkAllRead={markAllNotificationsRead}
          onClearAll={clearAllNotifications}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {pageComponents[currentPage]}
        </main>
      </div>

      {/* Command Palette */}
      <CommandPalette
        open={commandPaletteOpen}
        onOpenChange={setCommandPaletteOpen}
        onNavigate={handleNavigate}
        onQuickAction={handleQuickAction}
      />
    </div>
  )
}

export default App
