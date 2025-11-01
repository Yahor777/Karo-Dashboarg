import * as React from 'react'
import { Plus, CheckCircle2, Clock, AlertCircle } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'

interface TaskCardProps {
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
}

interface Column {
  id: string
  title: string
  icon: React.ReactNode
  color: string
  tasks: TaskCardProps[]
}

const priorityBadge = {
  low: 'text-green-500',
  medium: 'text-amber-500',
  high: 'text-red-500',
}

export function TasksKanban() {
  const [columns, setColumns] = React.useState<Column[]>([
    {
      id: 'backlog',
      title: 'Backlog',
      icon: <Clock className="h-4 w-4" />,
      color: 'border-blue-200',
      tasks: [
        {
          title: 'Research new analytics provider',
          description: 'Compare pricing and features for data dashboards',
          priority: 'medium',
        },
        {
          title: 'Define OLX search filters',
          description: 'Collect user stories for custom filters',
          priority: 'low',
        },
      ],
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      icon: <AlertCircle className="h-4 w-4" />,
      color: 'border-amber-200',
      tasks: [
        {
          title: 'Build PC builder presets',
          description: 'Create default configurations for gaming and productivity',
          priority: 'high',
        },
        {
          title: 'Curate Python resources',
          description: 'Add interactive tutorials and practice exercises',
          priority: 'medium',
        },
      ],
    },
    {
      id: 'review',
      title: 'Review',
      icon: <Clock className="h-4 w-4" />,
      color: 'border-purple-200',
      tasks: [
        {
          title: 'Validate AI responses',
          description: 'Review AI assistant context handling',
          priority: 'high',
        },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      icon: <CheckCircle2 className="h-4 w-4" />,
      color: 'border-green-200',
      tasks: [
        {
          title: 'Implement theme toggle',
          description: 'Add light and dark mode with persistence',
          priority: 'low',
        },
        {
          title: 'Create dashboard shell',
          description: 'Layout with sidebar, header, and content area',
          priority: 'medium',
        },
      ],
    },
  ])

  const [newTask, setNewTask] = React.useState({ title: '', description: '', priority: 'medium', columnId: 'backlog' })

  const addTask = () => {
    if (!newTask.title.trim()) return

    setColumns((prev) =>
      prev.map((column) =>
        column.id === newTask.columnId
          ? {
              ...column,
              tasks: [
                ...column.tasks,
                {
                  title: newTask.title,
                  description: newTask.description,
                  priority: newTask.priority as TaskCardProps['priority'],
                },
              ],
            }
          : column
      )
    )

    setNewTask({ title: '', description: '', priority: 'medium', columnId: newTask.columnId })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Project Kanban</h1>
          <p className="text-muted-foreground">
            Visualize your tasks across the entire Karo Dashboard project lifecycle.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            placeholder="Task title"
            value={newTask.title}
            onChange={(e) => setNewTask((state) => ({ ...state, title: e.target.value }))}
          />
          <Input
            placeholder="Description"
            value={newTask.description}
            onChange={(e) => setNewTask((state) => ({ ...state, description: e.target.value }))}
          />
          <select
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            value={newTask.priority}
            onChange={(e) => setNewTask((state) => ({ ...state, priority: e.target.value }))}
          >
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
          <select
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            value={newTask.columnId}
            onChange={(e) => setNewTask((state) => ({ ...state, columnId: e.target.value }))}
          >
            {columns.map((column) => (
              <option key={column.id} value={column.id}>
                {column.title}
              </option>
            ))}
          </select>
          <Button onClick={addTask} className="whitespace-nowrap">
            <Plus className="mr-2 h-4 w-4" /> Add Task
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        {columns.map((column) => (
          <Card key={column.id} className={`border ${column.color}`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg">
                <span className="flex items-center gap-2">
                  {column.icon}
                  {column.title}
                </span>
                <span className="text-sm text-muted-foreground">
                  {column.tasks.length} tasks
                </span>
              </CardTitle>
              <CardDescription>
                Keep track of {column.title.toLowerCase()} work items.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {column.tasks.map((task, index) => (
                <div key={`${column.id}-${index}`} className="rounded-md border border-border bg-background p-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{task.title}</h3>
                    <span className={`text-xs font-medium uppercase ${priorityBadge[task.priority]}`}>
                      {task.priority}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{task.description}</p>
                </div>
              ))}
              {column.tasks.length === 0 && (
                <div className="rounded-md border border-dashed border-muted-foreground/40 p-4 text-sm text-muted-foreground">
                  No tasks here yet.
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
