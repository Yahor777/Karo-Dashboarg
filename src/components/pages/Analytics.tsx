import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const monthlyData = [
  { month: 'Jan', revenue: 4000, users: 2400, tasks: 2400 },
  { month: 'Feb', revenue: 3000, users: 1398, tasks: 2210 },
  { month: 'Mar', revenue: 2000, users: 9800, tasks: 2290 },
  { month: 'Apr', revenue: 2780, users: 3908, tasks: 2000 },
  { month: 'May', revenue: 1890, users: 4800, tasks: 2181 },
  { month: 'Jun', revenue: 2390, users: 3800, tasks: 2500 },
  { month: 'Jul', revenue: 3490, users: 4300, tasks: 2100 },
]

const weeklyData = [
  { day: 'Mon', sessions: 45, pageViews: 180, bounceRate: 32 },
  { day: 'Tue', sessions: 52, pageViews: 210, bounceRate: 28 },
  { day: 'Wed', sessions: 61, pageViews: 245, bounceRate: 25 },
  { day: 'Thu', sessions: 55, pageViews: 220, bounceRate: 30 },
  { day: 'Fri', sessions: 48, pageViews: 192, bounceRate: 35 },
  { day: 'Sat', sessions: 38, pageViews: 152, bounceRate: 40 },
  { day: 'Sun', sessions: 33, pageViews: 132, bounceRate: 42 },
]

const trafficSources = [
  { source: 'Direct', visits: 2345, percentage: 35 },
  { source: 'Organic Search', visits: 1932, percentage: 29 },
  { source: 'Social Media', visits: 1456, percentage: 22 },
  { source: 'Referral', visits: 934, percentage: 14 },
]

export function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
        <p className="text-muted-foreground">
          Comprehensive insights into your activity and performance metrics.
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$19,550</div>
            <p className="text-xs text-muted-foreground">Last 7 months</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">30,206</div>
            <p className="text-xs text-muted-foreground">Last 7 months</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15,681</div>
            <p className="text-xs text-muted-foreground">Last 7 months</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg. Session</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4m 32s</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="col-span-2 md:col-span-1">
          <CardHeader>
            <CardTitle>Monthly Revenue & Users</CardTitle>
            <CardDescription>Tracking growth over the last 7 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-2 md:col-span-1">
          <CardHeader>
            <CardTitle>Weekly Sessions</CardTitle>
            <CardDescription>Daily session and page view trends.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sessions" fill="#3b82f6" />
                <Bar dataKey="pageViews" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-2 md:col-span-1">
          <CardHeader>
            <CardTitle>Task Completion Trend</CardTitle>
            <CardDescription>Monthly task completion over time.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="tasks" fill="#10b981" stroke="#10b981" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-2 md:col-span-1">
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <CardDescription>Where your visitors come from.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trafficSources.map((item) => (
                <div key={item.source}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium">{item.source}</span>
                    <span className="text-muted-foreground">{item.visits} visits ({item.percentage}%)</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
