import * as React from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Trello,
  BarChart3,
  Gamepad2,
  Search,
  Cpu,
  Bot,
  BookOpen,
  Image,
  Share2,
  Settings,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'

import { Button } from './ui/button'
import { ScrollArea } from './ui/scroll-area'
import { cn } from '@/lib/utils'

export type PageKey =
  | 'dashboard'
  | 'tasks'
  | 'analytics'
  | 'cs2'
  | 'olx'
  | 'pc-builder'
  | 'ai-assistant'
  | 'python-learning'
  | 'gallery'
  | 'import-export'
  | 'settings'

interface SidebarProps {
  currentPage: PageKey
  onNavigate: (page: PageKey) => void
  isCollapsed: boolean
  onToggleCollapsed: () => void
  isMobile?: boolean
}

interface NavItem {
  key: PageKey
  label: string
  icon: React.ComponentType<{ className?: string }>
}

interface NavSection {
  title: string
  items: NavItem[]
}

const navigation: NavSection[] = [
  {
    title: 'Main',
    items: [
      { key: 'dashboard', label: 'Overview', icon: LayoutDashboard },
      { key: 'tasks', label: 'Tasks Kanban', icon: Trello },
      { key: 'analytics', label: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    title: 'Tools',
    items: [
      { key: 'cs2', label: 'CS2 Tracker', icon: Gamepad2 },
      { key: 'olx', label: 'OLX Search', icon: Search },
      { key: 'pc-builder', label: 'PC Builder', icon: Cpu },
      { key: 'ai-assistant', label: 'AI Assistant', icon: Bot },
      { key: 'python-learning', label: 'Python Learning', icon: BookOpen },
      { key: 'gallery', label: 'Gallery', icon: Image },
    ],
  },
  {
    title: 'System',
    items: [
      { key: 'import-export', label: 'Import / Export', icon: Share2 },
      { key: 'settings', label: 'Settings', icon: Settings },
    ],
  },
]

export function Sidebar({
  currentPage,
  onNavigate,
  isCollapsed,
  onToggleCollapsed,
  isMobile = false,
}: SidebarProps) {
  const [openSections, setOpenSections] = React.useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {}
      navigation.forEach((section) => {
        initial[section.title] = true
      })
      return initial
    }
  )

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }))
  }

  return (
    <aside
      className={cn(
        'relative flex h-full flex-col border-r bg-card text-card-foreground transition-all duration-300',
        isCollapsed && !isMobile ? 'w-16' : 'w-64',
        isMobile ? 'w-full' : ''
      )}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div className={cn('text-lg font-semibold', isCollapsed && 'hidden')}>Karo</div>
        {!isMobile && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onToggleCollapsed}
          >
            {isCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </Button>
        )}
      </div>
      <ScrollArea className="flex-1 px-2">
        <nav className="space-y-4">
          {navigation.map((section) => {
            const isSectionOpen = openSections[section.title]
            return (
              <div key={section.title}
                className={cn(isCollapsed && 'rounded-lg bg-muted/40 p-2')}
              >
                <button
                  className={cn(
                    'flex w-full items-center justify-between rounded-md px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground transition hover:text-foreground',
                    isCollapsed && 'px-0 justify-center'
                  )}
                  onClick={() => toggleSection(section.title)}
                >
                  {!isCollapsed && section.title}
                  {!isCollapsed && (
                    isSectionOpen ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )
                  )}
                </button>
                {isSectionOpen && (
                  <div className={cn('mt-2 space-y-1', isCollapsed && 'mt-0 space-y-2')}>
                    {section.items.map((item) => {
                      const Icon = item.icon
                      const isActive = currentPage === item.key
                      return (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          key={item.key}
                          className={cn(
                            'group flex w-full items-center rounded-md px-2 py-2 text-sm transition-colors',
                            isActive
                              ? 'bg-primary text-primary-foreground shadow'
                              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                            isCollapsed && 'justify-center px-0'
                          )}
                          onClick={() => onNavigate(item.key)}
                        >
                          <Icon className="h-5 w-5" />
                          {!isCollapsed && <span className="ml-3">{item.label}</span>}
                          {!isCollapsed && isActive && (
                            <span className="ml-auto text-xs">Active</span>
                          )}
                        </motion.button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </ScrollArea>
    </aside>
  )
}
