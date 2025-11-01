import * as React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui/select'

interface MatchRecord {
  id: number
  map: string
  result: 'Win' | 'Loss'
  kills: number
  deaths: number
  assists: number
  rating: number
}

const maps = ['Mirage', 'Inferno', 'Nuke', 'Ancient', 'Overpass', 'Vertigo']

export function CS2Tracker() {
  const [records, setRecords] = React.useState<MatchRecord[]>([
    { id: 1, map: 'Mirage', result: 'Win', kills: 21, deaths: 15, assists: 6, rating: 1.32 },
    { id: 2, map: 'Inferno', result: 'Loss', kills: 17, deaths: 19, assists: 4, rating: 1.01 },
    { id: 3, map: 'Nuke', result: 'Win', kills: 24, deaths: 14, assists: 7, rating: 1.58 },
    { id: 4, map: 'Ancient', result: 'Win', kills: 18, deaths: 13, assists: 5, rating: 1.21 },
  ])

  const [newRecord, setNewRecord] = React.useState<Partial<MatchRecord>>({
    map: maps[0],
    result: 'Win',
    kills: 0,
    deaths: 0,
    assists: 0,
    rating: 1.0,
  })

  const addRecord = () => {
    if (typeof newRecord.kills !== 'number' || typeof newRecord.deaths !== 'number') return

    const record: MatchRecord = {
      id: records.length + 1,
      map: newRecord.map || maps[0],
      result: (newRecord.result as MatchRecord['result']) || 'Win',
      kills: newRecord.kills,
      deaths: newRecord.deaths,
      assists: newRecord.assists || 0,
      rating: newRecord.rating || 1.0,
    }

    setRecords((prev) => [...prev, record])
  }

  const totals = React.useMemo(() => {
    if (records.length === 0) return { kills: 0, deaths: 0, assists: 0, winRate: 0, rating: 0 }

    const kills = records.reduce((acc, record) => acc + record.kills, 0)
    const deaths = records.reduce((acc, record) => acc + record.deaths, 0)
    const assists = records.reduce((acc, record) => acc + record.assists, 0)
    const winRate =
      (records.filter((record) => record.result === 'Win').length / records.length) * 100
    const rating =
      records.reduce((acc, record) => acc + record.rating, 0) / records.length

    return { kills, deaths, assists, winRate, rating }
  }, [records])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">CS2 Performance Tracker</h1>
        <p className="text-muted-foreground">
          Track your match performance across maps, results, and key statistics.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Kills</CardTitle>
            <CardDescription>Across all recorded matches</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totals.kills}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Win Rate</CardTitle>
            <CardDescription>Percentage of matches won</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totals.winRate.toFixed(1)}%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>K/D Ratio</CardTitle>
            <CardDescription>Kills divided by deaths</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totals.deaths === 0 ? '∞' : (totals.kills / totals.deaths).toFixed(2)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Average Rating</CardTitle>
            <CardDescription>HLTV style performance rating</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totals.rating.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Log a Match</CardTitle>
          <CardDescription>Capture key stats from your latest match.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-6">
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-muted-foreground">Map</label>
              <Select
                value={newRecord.map || maps[0]}
                onValueChange={(value) => setNewRecord((prev) => ({ ...prev, map: value }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select map" value={newRecord.map} />
                </SelectTrigger>
                <SelectContent>
                  {maps.map((map) => (
                    <SelectItem key={map} value={map}>
                      {map}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-1">
              <label className="text-xs font-medium text-muted-foreground">Result</label>
              <Select
                value={newRecord.result || 'Win'}
                onValueChange={(value) => setNewRecord((prev) => ({ ...prev, result: value as MatchRecord['result'] }))}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue value={newRecord.result} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Win">Win</SelectItem>
                  <SelectItem value="Loss">Loss</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Kills</label>
              <Input
                type="number"
                min={0}
                className="mt-1"
                value={newRecord.kills}
                onChange={(e) => setNewRecord((prev) => ({ ...prev, kills: Number(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Deaths</label>
              <Input
                type="number"
                min={0}
                className="mt-1"
                value={newRecord.deaths}
                onChange={(e) => setNewRecord((prev) => ({ ...prev, deaths: Number(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Assists</label>
              <Input
                type="number"
                min={0}
                className="mt-1"
                value={newRecord.assists}
                onChange={(e) => setNewRecord((prev) => ({ ...prev, assists: Number(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">Rating</label>
              <Input
                type="number"
                step="0.01"
                min={0}
                max={3}
                className="mt-1"
                value={newRecord.rating}
                onChange={(e) => setNewRecord((prev) => ({ ...prev, rating: Number(e.target.value) }))}
              />
            </div>
          </div>
          <Button className="mt-4" onClick={addRecord}>Log Match</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Match History</CardTitle>
          <CardDescription>Recently played matches and performance.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {records.map((record) => (
              <div
                key={record.id}
                className="grid grid-cols-2 gap-2 rounded-md border border-border bg-background p-3 text-sm md:grid-cols-6"
              >
                <div>
                  <p className="font-medium">{record.map}</p>
                  <p className="text-xs text-muted-foreground">Map</p>
                </div>
                <div>
                  <p className="font-medium">{record.result}</p>
                  <p className="text-xs text-muted-foreground">Result</p>
                </div>
                <div>
                  <p className="font-medium">{record.kills}</p>
                  <p className="text-xs text-muted-foreground">Kills</p>
                </div>
                <div>
                  <p className="font-medium">{record.deaths}</p>
                  <p className="text-xs text-muted-foreground">Deaths</p>
                </div>
                <div>
                  <p className="font-medium">{record.assists}</p>
                  <p className="text-xs text-muted-foreground">Assists</p>
                </div>
                <div>
                  <p className="font-medium">{record.rating.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">Rating</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
