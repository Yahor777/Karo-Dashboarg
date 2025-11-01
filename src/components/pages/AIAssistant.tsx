import * as React from 'react'
import { Send, Bot, User, AlertTriangle } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui/select'
import { ScrollArea } from '../ui/scroll-area'
import { sendMessage, getAISettings, isAIConfigured, OPENROUTER_MODELS, type Message } from '@/lib/ai-settings'
import { toast } from 'sonner'

export function AIAssistant() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI assistant. How can I help you today?',
    },
  ])
  const [input, setInput] = React.useState('')
  const [isLoading, setIsLoading] = React.useState(false)
  const [selectedModel, setSelectedModel] = React.useState(OPENROUTER_MODELS[1].value)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  const aiConfigured = isAIConfigured()
  const settings = getAISettings()

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  React.useEffect(() => {
    if (settings?.model) {
      setSelectedModel(settings.model)
    }
  }, [settings])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    if (!aiConfigured) {
      toast.error('Please configure AI settings first in the Settings page.')
      return
    }

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await sendMessage([...messages, userMessage], {
        ...settings!,
        model: selectedModel,
      })

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response,
        },
      ])
    } catch (error: any) {
      console.error('AI Error:', error)
      toast.error(`Failed to get response: ${error.message}`)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `I apologize, but I encountered an error: ${error.message}`,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Assistant</h1>
        <p className="text-muted-foreground">
          Chat with an AI assistant powered by advanced language models.
        </p>
      </div>

      {!aiConfigured && (
        <Card className="border-amber-500/50 bg-amber-500/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="h-5 w-5" />
              AI Not Configured
            </CardTitle>
            <CardDescription>
              Please configure your AI settings in the Settings page to use the AI assistant.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <div className="flex flex-col gap-4 lg:flex-row">
        <Card className="flex-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Chat Interface</CardTitle>
                <CardDescription>Have a conversation with the AI.</CardDescription>
              </div>
              <Select value={selectedModel} onValueChange={setSelectedModel}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {OPENROUTER_MODELS.map((model) => (
                    <SelectItem key={model.value} value={model.value}>
                      {model.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ScrollArea ref={scrollRef} className="h-[500px] rounded-md border border-border p-4">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex gap-3 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${message.role === 'user' ? 'bg-primary' : 'bg-muted'}`}>
                        {message.role === 'user' ? (
                          <User className="h-4 w-4 text-primary-foreground" />
                        ) : (
                          <Bot className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                      <div className={`rounded-lg px-4 py-2 ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                      <Bot className="h-4 w-4 animate-pulse text-muted-foreground" />
                    </div>
                    <div className="rounded-lg bg-muted px-4 py-2">
                      <p className="text-sm text-muted-foreground">Thinking...</p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="flex gap-2">
              <Textarea
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                className="min-h-[80px]"
                disabled={!aiConfigured || isLoading}
              />
              <Button
                onClick={handleSend}
                disabled={!aiConfigured || isLoading || !input.trim()}
                size="icon"
                className="h-[80px] w-[80px]"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Press Enter to send, Shift+Enter for new line
            </p>
          </CardContent>
        </Card>

        <Card className="lg:w-80">
          <CardHeader>
            <CardTitle>Chat Tips</CardTitle>
            <CardDescription>Get the most out of your AI assistant.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-1">Be Specific</h4>
              <p className="text-muted-foreground">Provide clear context and details in your questions.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Ask Follow-ups</h4>
              <p className="text-muted-foreground">The AI remembers conversation context.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Code Assistance</h4>
              <p className="text-muted-foreground">Ask for code examples, debugging, or explanations.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Creative Tasks</h4>
              <p className="text-muted-foreground">Request ideas, brainstorming, or content generation.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
