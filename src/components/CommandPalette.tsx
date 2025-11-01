import * as React from 'react'
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from './ui/command'
import { Dialog, DialogContent } from './ui/dialog'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (key: string) => void
  onQuickAction?: (action: string) => void
}

const PAGES = [
  { key: 'dashboard', label: 'Dashboard', group: 'Main' },
  { key: 'tasks', label: 'Tasks Kanban', group: 'Main' },
  { key: 'analytics', label: 'Analytics', group: 'Main' },
  { key: 'cs2', label: 'CS2 Tracker', group: 'Tools' },
  { key: 'olx', label: 'OLX Search', group: 'Tools' },
  { key: 'pc-builder', label: 'PC Builder', group: 'Tools' },
  { key: 'ai-assistant', label: 'AI Assistant', group: 'Tools' },
  { key: 'python-learning', label: 'Python Learning', group: 'Tools' },
  { key: 'gallery', label: 'Gallery', group: 'Tools' },
  { key: 'import-export', label: 'Import & Export', group: 'System' },
  { key: 'settings', label: 'Settings', group: 'System' },
]

const QUICK_ACTIONS = [
  { key: 'create-task', label: 'Create new task' },
  { key: 'open-settings', label: 'Open settings' },
  { key: 'toggle-theme', label: 'Toggle theme' },
]

export function CommandPalette({ open, onOpenChange, onNavigate, onQuickAction }: CommandPaletteProps) {
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [open, onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0" onClose={() => onOpenChange(false)}>
        <Command className="rounded-lg border shadow-lg">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Pages">
              {PAGES.map((page) => (
                <CommandItem
                  key={page.key}
                  value={`${page.label} ${page.group}`}
                  onSelect={() => {
                    onNavigate(page.key)
                    onOpenChange(false)
                  }}
                >
                  {page.label}
                  <span className="ml-auto text-xs text-muted-foreground">{page.group}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Quick Actions">
              {QUICK_ACTIONS.map((action) => (
                <CommandItem
                  key={action.key}
                  value={action.label}
                  onSelect={() => {
                    if (action.key === 'open-settings') {
                      onNavigate('settings')
                    } else {
                      onQuickAction?.(action.key)
                    }
                    onOpenChange(false)
                  }}
                >
                  {action.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
