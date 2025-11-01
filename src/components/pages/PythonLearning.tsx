import { BookOpen, Code, CheckCircle2, Lock } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'

interface Lesson {
  id: number
  title: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  completed: boolean
  locked: boolean
}

const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Python Basics',
    description: 'Variables, data types, and basic operations',
    difficulty: 'beginner',
    completed: true,
    locked: false,
  },
  {
    id: 2,
    title: 'Control Flow',
    description: 'If statements, loops, and conditional logic',
    difficulty: 'beginner',
    completed: true,
    locked: false,
  },
  {
    id: 3,
    title: 'Functions',
    description: 'Define and use functions effectively',
    difficulty: 'beginner',
    completed: false,
    locked: false,
  },
  {
    id: 4,
    title: 'Data Structures',
    description: 'Lists, tuples, sets, and dictionaries',
    difficulty: 'intermediate',
    completed: false,
    locked: false,
  },
  {
    id: 5,
    title: 'Object-Oriented Programming',
    description: 'Classes, objects, inheritance, and polymorphism',
    difficulty: 'intermediate',
    completed: false,
    locked: false,
  },
  {
    id: 6,
    title: 'File I/O',
    description: 'Reading and writing files',
    difficulty: 'intermediate',
    completed: false,
    locked: true,
  },
  {
    id: 7,
    title: 'Error Handling',
    description: 'Try-except blocks and exception handling',
    difficulty: 'intermediate',
    completed: false,
    locked: true,
  },
  {
    id: 8,
    title: 'Advanced Topics',
    description: 'Decorators, generators, and context managers',
    difficulty: 'advanced',
    completed: false,
    locked: true,
  },
]

const difficultyColors = {
  beginner: 'bg-green-500/10 text-green-600 border-green-500/20',
  intermediate: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  advanced: 'bg-red-500/10 text-red-600 border-red-500/20',
}

export function PythonLearning() {
  const completedCount = lessons.filter((lesson) => lesson.completed).length
  const progress = (completedCount / lessons.length) * 100

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Python Learning Path</h1>
        <p className="text-muted-foreground">
          Master Python programming with structured lessons and interactive exercises.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
            <CardDescription>Lessons completed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {completedCount} / {lessons.length}
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Current Level</CardTitle>
            <CardDescription>Your proficiency</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Beginner</div>
            <p className="text-sm text-muted-foreground mt-1">
              Complete more lessons to advance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Next Milestone</CardTitle>
            <CardDescription>Goal to reach</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Intermediate</div>
            <p className="text-sm text-muted-foreground mt-1">
              Complete 5 lessons to unlock
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Learning Path</CardTitle>
          <CardDescription>Follow the structured curriculum to master Python.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {lessons.map((lesson) => (
              <div
                key={lesson.id}
                className={`flex items-center gap-4 rounded-md border p-4 ${
                  lesson.locked ? 'opacity-50' : ''
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  {lesson.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  ) : lesson.locked ? (
                    <Lock className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{lesson.title}</h3>
                    <Badge
                      variant="outline"
                      className={difficultyColors[lesson.difficulty]}
                    >
                      {lesson.difficulty}
                    </Badge>
                    {lesson.completed && (
                      <Badge variant="secondary">Completed</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{lesson.description}</p>
                </div>
                <Button
                  variant={lesson.completed ? 'outline' : 'default'}
                  disabled={lesson.locked}
                >
                  {lesson.locked ? (
                    <>
                      <Lock className="mr-2 h-4 w-4" /> Locked
                    </>
                  ) : lesson.completed ? (
                    'Review'
                  ) : (
                    'Start'
                  )}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Practice Playground</CardTitle>
          <CardDescription>Write and test Python code interactively.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border bg-muted/50 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Code className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Python Editor</span>
            </div>
            <pre className="rounded-md bg-background p-4 text-sm">
              <code>{`# Write your Python code here
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))`}</code>
            </pre>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline">Clear</Button>
              <Button>Run Code</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
