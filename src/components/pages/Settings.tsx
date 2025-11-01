import * as React from 'react'
import { Palette, Bot, Save, Sun, Moon, Droplets, Type } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Textarea } from '../ui/textarea'
import { saveAISettings, getAISettings, OPENROUTER_MODELS } from '@/lib/ai-settings'
import { toast } from 'sonner'

const accentOptions: Record<string, { primary: string; foreground: string }> = {
  blue: { primary: '221.2 83.2% 53.3%', foreground: '210 40% 98%' },
  violet: { primary: '262 83% 58%', foreground: '210 40% 98%' },
  teal: { primary: '172 66% 45%', foreground: '210 40% 98%' },
  amber: { primary: '38 92% 50%', foreground: '25 95% 10%' },
}

const fontOptions = [
  { value: 'font-sans', label: 'Inter (Sans Serif)' },
  { value: 'font-serif', label: 'Merriweather (Serif)' },
  { value: 'font-mono', label: 'Fira Code (Mono)' },
]

export function Settings() {
  const [theme, setTheme] = React.useState<'light' | 'dark'>(
    (localStorage.getItem('theme') as 'light' | 'dark') || 'light'
  )
  const [accent, setAccent] = React.useState(localStorage.getItem('accentColor') || 'blue')
  const [font, setFont] = React.useState(localStorage.getItem('fontStyle') || 'font-sans')

  const existingAISettings = React.useMemo(() => getAISettings(), [])
  const [provider, setProvider] = React.useState<'openrouter' | 'custom'>(existingAISettings?.provider || 'openrouter')
  const [apiKey, setApiKey] = React.useState(existingAISettings?.apiKey || '')
  const [customUrl, setCustomUrl] = React.useState(existingAISettings?.customUrl || '')
  const [model, setModel] = React.useState(existingAISettings?.model || OPENROUTER_MODELS[0].value)
  const [systemPrompt, setSystemPrompt] = React.useState(
    localStorage.getItem('ai-system-prompt') || 'You are Karo Dashboard, a helpful assistant.'
  )

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  React.useEffect(() => {
    const accentConfig = accentOptions[accent]
    if (accentConfig) {
      document.documentElement.style.setProperty('--primary', accentConfig.primary)
      document.documentElement.style.setProperty('--primary-foreground', accentConfig.foreground)
      document.documentElement.style.setProperty('--accent', accentConfig.primary)
      document.documentElement.style.setProperty('--accent-foreground', accentConfig.foreground)
      localStorage.setItem('accentColor', accent)
    }
  }, [accent])

  React.useEffect(() => {
    const body = document.body
    body.classList.remove(...fontOptions.map((option) => option.value))
    body.classList.add(font)
    localStorage.setItem('fontStyle', font)
  }, [font])

  const handleSaveAISettings = () => {
    if (!apiKey.trim()) {
      toast.error('Please enter an API key')
      return
    }

    if (provider === 'custom' && !customUrl.trim()) {
      toast.error('Please enter a custom API URL')
      return
    }

    saveAISettings({
      provider: provider as 'openrouter' | 'custom',
      apiKey: apiKey.trim(),
      customUrl: provider === 'custom' ? customUrl.trim() : undefined,
      model,
    })

    localStorage.setItem('ai-system-prompt', systemPrompt)

    toast.success('AI settings saved successfully')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Customize your dashboard experience and manage integrations.
        </p>
      </div>

      <Tabs defaultValue="appearance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="appearance" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center gap-2">
            <Bot className="h-4 w-4" />
            AI
          </TabsTrigger>
        </TabsList>

        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Theme</CardTitle>
              <CardDescription>Toggle between light and dark mode.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                className="flex h-24 flex-col items-start gap-3"
                onClick={() => setTheme('light')}
              >
                <Sun className="h-5 w-5" />
                <div>
                  <p className="font-semibold">Light</p>
                  <p className="text-sm text-muted-foreground">
                    Bright, minimal interface for daylight use.
                  </p>
                </div>
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                className="flex h-24 flex-col items-start gap-3"
                onClick={() => setTheme('dark')}
              >
                <Moon className="h-5 w-5" />
                <div>
                  <p className="font-semibold">Dark</p>
                  <p className="text-sm text-muted-foreground">
                    Low-light optimized experience for night use.
                  </p>
                </div>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Accent Color</CardTitle>
              <CardDescription>Select the primary color for highlights.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-4">
              {Object.keys(accentOptions).map((option) => (
                <Button
                  key={option}
                  variant={accent === option ? 'default' : 'outline'}
                  className="flex h-20 flex-col items-start gap-2"
                  onClick={() => setAccent(option)}
                >
                  <Droplets className="h-5 w-5" />
                  <span className="capitalize">{option}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Font Style</CardTitle>
              <CardDescription>Choose the typography that suits you.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              {fontOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={font === option.value ? 'default' : 'outline'}
                  className="flex h-20 flex-col items-start gap-2"
                  onClick={() => setFont(option.value)}
                >
                  <Type className="h-5 w-5" />
                  {option.label}
                </Button>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Provider Settings</CardTitle>
              <CardDescription>Configure your AI integration details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label className="text-xs text-muted-foreground">AI Provider</Label>
                  <Select value={provider} onValueChange={(value) => setProvider(value as 'openrouter' | 'custom')}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="openrouter">OpenRouter</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Default Model</Label>
                  <Select value={model} onValueChange={setModel}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {OPENROUTER_MODELS.map((modelOption) => (
                        <SelectItem key={modelOption.value} value={modelOption.value}>
                          {modelOption.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">API Key</Label>
                <Input
                  type="password"
                  placeholder="Enter your API key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="mt-1"
                />
              </div>

              {provider === 'custom' && (
                <div>
                  <Label className="text-xs text-muted-foreground">Custom API URL</Label>
                  <Input
                    placeholder="https://example.com/api/v1/chat"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    className="mt-1"
                  />
                </div>
              )}

              <div>
                <Label className="text-xs text-muted-foreground">System Prompt</Label>
                <Textarea
                  rows={4}
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  className="mt-1 text-sm"
                />
              </div>

              <Button onClick={handleSaveAISettings}>
                <Save className="mr-2 h-4 w-4" />
                Save Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
