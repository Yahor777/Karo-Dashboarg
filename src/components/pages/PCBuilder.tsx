import * as React from 'react'
import { Monitor, Cpu, HardDrive, Gauge, DollarSign } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui/select'
import { Button } from '../ui/button'

interface ComponentOption {
  label: string
  price: number
}

const components = {
  cpu: [
    { label: 'Intel Core i5-13600K', price: 320 },
    { label: 'Intel Core i7-13700K', price: 450 },
    { label: 'AMD Ryzen 5 7600X', price: 299 },
    { label: 'AMD Ryzen 7 7700X', price: 399 },
  ],
  gpu: [
    { label: 'NVIDIA RTX 4070', price: 599 },
    { label: 'NVIDIA RTX 4070 Ti', price: 799 },
    { label: 'AMD RX 7800 XT', price: 549 },
    { label: 'AMD RX 7900 XT', price: 799 },
  ],
  ram: [
    { label: '16GB DDR5 5600MHz', price: 120 },
    { label: '32GB DDR5 6000MHz', price: 220 },
    { label: '64GB DDR5 6400MHz', price: 420 },
  ],
  storage: [
    { label: '1TB NVMe SSD', price: 120 },
    { label: '2TB NVMe SSD', price: 200 },
    { label: '4TB NVMe SSD', price: 400 },
  ],
  motherboard: [
    { label: 'ASUS TUF Gaming Z790', price: 299 },
    { label: 'Gigabyte X670 Aorus Elite', price: 329 },
    { label: 'MSI B650 Tomahawk', price: 239 },
  ],
  cooling: [
    { label: 'Air Cooler - Noctua NH-D15', price: 99 },
    { label: '240mm AIO Liquid Cooler', price: 139 },
    { label: '360mm AIO Liquid Cooler', price: 189 },
  ],
}

export function PCBuilder() {
  const [build, setBuild] = React.useState<Record<string, ComponentOption>>({})

  const totalPrice = React.useMemo(() => {
    return Object.values(build).reduce((sum, component) => sum + component.price, 0)
  }, [build])

  const handleSelect = (category: string, optionLabel: string) => {
    const option = (components as Record<string, ComponentOption[]>)[category].find(
      (item) => item.label === optionLabel
    )
    if (!option) return

    setBuild((prev) => ({ ...prev, [category]: option }))
  }

  const clearBuild = () => setBuild({})

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">PC Builder</h1>
        <p className="text-muted-foreground">
          Configure your dream PC with real-time pricing and component suggestions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
          <CardDescription>Select components to build your PC.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.entries(components).map(([category, options]) => (
            <div key={category} className="grid gap-4 md:grid-cols-[200px_1fr]">
              <div className="flex items-center gap-3">
                {category === 'cpu' && <Cpu className="h-5 w-5 text-muted-foreground" />}
                {category === 'gpu' && <Monitor className="h-5 w-5 text-muted-foreground" />}
                {category === 'storage' && <HardDrive className="h-5 w-5 text-muted-foreground" />}
                {category === 'ram' && <Gauge className="h-5 w-5 text-muted-foreground" />}
                {category === 'motherboard' && <Cpu className="h-5 w-5 text-muted-foreground" />}
                {category === 'cooling' && <Gauge className="h-5 w-5 text-muted-foreground" />}
                <div>
                  <p className="text-sm font-semibold uppercase">{category}</p>
                  <p className="text-xs text-muted-foreground">Choose your preferred {category}</p>
                </div>
              </div>
              <Select
                value={build[category]?.label || ''}
                onValueChange={(value) => handleSelect(category, value)}
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={`Select ${category}`}
                    value={build[category]?.label}
                  />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem key={option.label} value={option.label}>
                      <div className="flex items-center justify-between gap-4">
                        <span>{option.label}</span>
                        <span className="text-xs text-muted-foreground">
                          ${option.price.toLocaleString()}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Build Summary</CardTitle>
            <CardDescription>A snapshot of your customized configuration.</CardDescription>
          </div>
          <Button variant="outline" onClick={clearBuild}>
            Clear Build
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            {Object.entries(build).length === 0 ? (
              <div className="rounded-md border border-dashed border-muted-foreground/40 p-6 text-center text-muted-foreground">
                No components selected yet. Choose components to see the summary here.
              </div>
            ) : (
              Object.entries(build).map(([category, option]) => (
                <div key={category} className="flex items-center justify-between rounded-md border border-border bg-background px-4 py-2 text-sm">
                  <div className="font-medium capitalize">{category}</div>
                  <div className="flex items-center gap-4">
                    <span>{option.label}</span>
                    <span className="font-semibold">${option.price.toLocaleString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="flex items-center justify-between rounded-md border border-primary/40 bg-primary/10 px-4 py-3">
            <div className="flex items-center gap-2 text-primary">
              <DollarSign className="h-5 w-5" />
              <span className="text-sm font-medium">Estimated Total</span>
            </div>
            <div className="text-2xl font-bold text-primary">${totalPrice.toLocaleString()}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
