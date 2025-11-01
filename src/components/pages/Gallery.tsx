import * as React from 'react'
import { Image as ImageIcon, Filter, Tags } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'

interface GalleryItem {
  id: number
  title: string
  category: string
  tags: string[]
  color: string
}

const items: GalleryItem[] = [
  { id: 1, title: 'Sunset Horizon', category: 'Nature', tags: ['sunset', 'landscape'], color: 'from-orange-400 to-red-500' },
  { id: 2, title: 'Urban Nightscape', category: 'City', tags: ['city', 'night'], color: 'from-slate-600 to-slate-800' },
  { id: 3, title: 'Serene Lake', category: 'Nature', tags: ['water', 'calm'], color: 'from-blue-400 to-cyan-500' },
  { id: 4, title: 'Abstract Shapes', category: 'Abstract', tags: ['art', 'geometry'], color: 'from-purple-500 to-indigo-500' },
  { id: 5, title: 'Mountain Peaks', category: 'Nature', tags: ['mountains', 'snow'], color: 'from-sky-400 to-blue-600' },
  { id: 6, title: 'City Sunrise', category: 'City', tags: ['sunrise', 'skyline'], color: 'from-amber-400 to-rose-500' },
  { id: 7, title: 'Digital Waves', category: 'Abstract', tags: ['tech', 'waves'], color: 'from-teal-400 to-emerald-500' },
  { id: 8, title: 'Forest Path', category: 'Nature', tags: ['forest', 'trail'], color: 'from-green-500 to-emerald-600' },
]

const categories = ['All', 'Nature', 'City', 'Abstract']
const allTags = Array.from(new Set(items.flatMap((item) => item.tags)))

export function Gallery() {
  const [searchTerm, setSearchTerm] = React.useState('')
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All')
  const [selectedTags, setSelectedTags] = React.useState<string[]>([])

  const filteredItems = React.useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
      const matchesTags =
        selectedTags.length === 0 || selectedTags.every((tag) => item.tags.includes(tag))

      return matchesSearch && matchesCategory && matchesTags
    })
  }, [searchTerm, selectedCategory, selectedTags])

  const toggleTag = (tag: string) => {
    setSelectedTags((current) =>
      current.includes(tag)
        ? current.filter((t) => t !== tag)
        : [...current, tag]
    )
  }

  const resetFilters = () => {
    setSearchTerm('')
    setSelectedCategory('All')
    setSelectedTags([])
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gallery</h1>
        <p className="text-muted-foreground">
          Browse, filter, and search through your curated collection of images.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Search and filter by category or tags.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Search</label>
              <Input
                placeholder="Search by title"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Category</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Tags</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {allTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant={selectedTags.includes(tag) ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => toggleTag(tag)}
                  >
                    <Tags className="mr-1 h-3 w-3" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" onClick={resetFilters}>
              <Filter className="mr-2 h-4 w-4" />
              Reset Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <div className={`h-40 bg-gradient-to-br ${item.color}`} />
            <CardContent className="space-y-3 pt-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <ImageIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="text-sm text-muted-foreground">{item.category}</div>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredItems.length === 0 && (
          <Card className="col-span-full border-dashed">
            <CardContent className="p-12 text-center text-muted-foreground">
              No items match your filters. Try adjusting your search.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
