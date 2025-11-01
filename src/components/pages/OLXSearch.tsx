import * as React from 'react'
import { Search, Filter, MapPin, DollarSign, Calendar } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui/select'

interface SearchResult {
  id: number
  title: string
  price: number
  location: string
  datePosted: string
  seller: string
  category: string
}

const mockResults: SearchResult[] = [
  {
    id: 1,
    title: 'Gaming Laptop - RTX 3070',
    price: 45000,
    location: 'Lahore',
    datePosted: '2 hours ago',
    seller: 'TechStore',
    category: 'Electronics',
  },
  {
    id: 2,
    title: 'iPhone 13 Pro Max',
    price: 120000,
    location: 'Karachi',
    datePosted: '1 day ago',
    seller: 'MobileHub',
    category: 'Phones',
  },
  {
    id: 3,
    title: 'Sofa Set - 5 Seater',
    price: 25000,
    location: 'Islamabad',
    datePosted: '3 days ago',
    seller: 'FurnitureWorld',
    category: 'Furniture',
  },
]

export function OLXSearch() {
  const [query, setQuery] = React.useState('')
  const [location, setLocation] = React.useState('all')
  const [category, setCategory] = React.useState('all')
  const [minPrice, setMinPrice] = React.useState('')
  const [maxPrice, setMaxPrice] = React.useState('')
  const [results, setResults] = React.useState<SearchResult[]>(mockResults)

  const handleSearch = () => {
    // In a real implementation, this would call an API
    let filtered = mockResults

    if (query) {
      filtered = filtered.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      )
    }

    if (location !== 'all') {
      filtered = filtered.filter((item) => item.location.toLowerCase() === location.toLowerCase())
    }

    if (category !== 'all') {
      filtered = filtered.filter((item) => item.category.toLowerCase() === category.toLowerCase())
    }

    if (minPrice) {
      filtered = filtered.filter((item) => item.price >= Number(minPrice))
    }

    if (maxPrice) {
      filtered = filtered.filter((item) => item.price <= Number(maxPrice))
    }

    setResults(filtered)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">OLX Marketplace Search</h1>
        <p className="text-muted-foreground">
          Find products on the OLX marketplace with advanced filters.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search & Filters</CardTitle>
          <CardDescription>Refine your search with multiple criteria.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">Search Query</label>
              <div className="relative mt-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="e.g. Gaming Laptop"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-9"
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Location</label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="lahore">Lahore</SelectItem>
                  <SelectItem value="karachi">Karachi</SelectItem>
                  <SelectItem value="islamabad">Islamabad</SelectItem>
                  <SelectItem value="rawalpindi">Rawalpindi</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Category</label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="phones">Phones</SelectItem>
                  <SelectItem value="furniture">Furniture</SelectItem>
                  <SelectItem value="vehicles">Vehicles</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Min Price</label>
              <div className="relative mt-1">
                <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Max Price</label>
              <div className="relative mt-1">
                <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="100000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="flex items-end">
              <Button onClick={handleSearch} className="w-full">
                <Filter className="mr-2 h-4 w-4" /> Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Search Results</CardTitle>
          <CardDescription>Found {results.length} listings matching your criteria.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {results.length === 0 ? (
              <div className="rounded-md border border-dashed border-muted-foreground/40 p-8 text-center text-muted-foreground">
                No results found. Try adjusting your filters.
              </div>
            ) : (
              results.map((result) => (
                <div
                  key={result.id}
                  className="flex flex-col gap-4 rounded-md border border-border bg-background p-4 md:flex-row md:items-center"
                >
                  <div className="flex-1 space-y-1">
                    <h3 className="text-lg font-semibold">{result.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {result.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {result.datePosted}
                      </div>
                      <div>Seller: {result.seller}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {result.price.toLocaleString()} PKR
                      </div>
                      <div className="text-xs text-muted-foreground">{result.category}</div>
                    </div>
                    <Button size="sm">View Details</Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
