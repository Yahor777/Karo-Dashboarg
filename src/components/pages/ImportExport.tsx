import * as React from 'react'
import { Download, Upload, FileJson, AlertCircle } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'
import { toast } from 'sonner'

export function ImportExport() {
  const [jsonData, setJsonData] = React.useState('')
  const [importError, setImportError] = React.useState('')

  const handleExport = () => {
    const data = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      settings: {
        theme: localStorage.getItem('theme') || 'light',
        currentPage: localStorage.getItem('currentPage') || 'dashboard',
      },
      aiSettings: localStorage.getItem('ai-settings'),
      notifications: localStorage.getItem('notifications'),
    }

    const jsonString = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `karo-dashboard-export-${Date.now()}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    toast.success('Data exported successfully!')
  }

  const handleImport = () => {
    setImportError('')

    if (!jsonData.trim()) {
      setImportError('Please paste JSON data to import')
      return
    }

    try {
      const data = JSON.parse(jsonData)

      if (!data.version) {
        setImportError('Invalid export file format')
        return
      }

      // Import settings
      if (data.settings?.theme) {
        localStorage.setItem('theme', data.settings.theme)
      }
      if (data.settings?.currentPage) {
        localStorage.setItem('currentPage', data.settings.currentPage)
      }
      if (data.aiSettings) {
        localStorage.setItem('ai-settings', data.aiSettings)
      }
      if (data.notifications) {
        localStorage.setItem('notifications', data.notifications)
      }

      toast.success('Data imported successfully! Refresh the page to see changes.')
      setJsonData('')
    } catch (error: any) {
      setImportError(`Invalid JSON: ${error.message}`)
      toast.error('Failed to import data')
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      setJsonData(content)
      toast.success('File loaded! Click "Import Data" to apply changes.')
    }
    reader.onerror = () => {
      toast.error('Failed to read file')
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Import & Export</h1>
        <p className="text-muted-foreground">
          Backup your dashboard data or migrate to a different device.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export Data
            </CardTitle>
            <CardDescription>Download all your dashboard data as a JSON file.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-md border border-border bg-muted/50 p-4">
              <div className="flex items-center gap-3 mb-3">
                <FileJson className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Export includes:</p>
                  <ul className="text-xs text-muted-foreground space-y-1 mt-1">
                    <li>• Theme preferences</li>
                    <li>• AI configuration</li>
                    <li>• Notifications</li>
                    <li>• Current page state</li>
                  </ul>
                </div>
              </div>
            </div>
            <Button onClick={handleExport} className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Export to JSON
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Import Data
            </CardTitle>
            <CardDescription>
              Restore your dashboard from a previously exported JSON file.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground">
                Upload JSON File
              </label>
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleFileUpload}
                className="mt-1 block w-full text-sm text-muted-foreground file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
              />
            </div>
            <div className="text-center text-muted-foreground text-xs">or</div>
            <div>
              <label className="text-xs font-medium text-muted-foreground">
                Paste JSON Data
              </label>
              <Textarea
                placeholder='{"version": "1.0", ...}'
                value={jsonData}
                onChange={(e) => {
                  setJsonData(e.target.value)
                  setImportError('')
                }}
                className="mt-1 font-mono text-xs"
                rows={6}
              />
            </div>
            {importError && (
              <div className="flex items-start gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="h-4 w-4 mt-0.5" />
                <span>{importError}</span>
              </div>
            )}
            <Button onClick={handleImport} className="w-full" disabled={!jsonData.trim()}>
              <Upload className="mr-2 h-4 w-4" />
              Import Data
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Important Notes</CardTitle>
          <CardDescription>Please read before importing or exporting data.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
            <p>
              <strong>Backup regularly:</strong> Export your data periodically to prevent data
              loss.
            </p>
          </div>
          <div className="flex items-start gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
            <p>
              <strong>Sensitive data:</strong> Exported files may contain API keys and sensitive
              information. Store them securely.
            </p>
          </div>
          <div className="flex items-start gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
            <p>
              <strong>Import overwrites:</strong> Importing data will overwrite existing settings
              and configurations.
            </p>
          </div>
          <div className="flex items-start gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
            <p>
              <strong>Compatibility:</strong> Only import files exported from Karo Dashboard to
              ensure compatibility.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
