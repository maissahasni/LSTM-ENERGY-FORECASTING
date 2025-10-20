"use client"

import { useState, useEffect } from "react"
import {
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
  ComposedChart,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, TrendingDown, Zap } from "lucide-react"

interface Device {
  id: number
  name: string
  room: string
  type: string
  power: number
  isOn: boolean
}

interface AnalyticsProps {
  devices: Device[]
  solarGeneration: number
  consumption: number
}

export default function AdvancedAnalytics({ devices, solarGeneration, consumption }: AnalyticsProps) {
  const [hourlyData, setHourlyData] = useState<any[]>([])
  const [dailyData, setDailyData] = useState<any[]>([])
  const [predictions, setPredictions] = useState<any[]>([])

  useEffect(() => {
    // Generate hourly data for the last 24 hours
    const hours = Array.from({ length: 24 }, (_, i) => {
      const hour = (i - 23 + new Date().getHours()) % 24
      const baseConsumption = 1000 + Math.sin((hour / 24) * Math.PI * 2) * 500
      const baseSolar = Math.max(0, 2000 + Math.cos(((hour - 12) / 24) * Math.PI * 2) * 1500)
      return {
        hour: `${hour}:00`,
        consumption: Math.round(baseConsumption + Math.random() * 200),
        solar: Math.round(baseSolar + Math.random() * 300),
        net: Math.round(baseSolar - baseConsumption),
      }
    })
    setHourlyData(hours)

    // Generate daily data for the last 7 days
    const days = Array.from({ length: 7 }, (_, i) => {
      const dayIndex = i - 6
      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      const today = new Date()
      const date = new Date(today.getTime() + dayIndex * 24 * 60 * 60 * 1000)
      const dayName = dayNames[date.getDay()]

      return {
        day: dayName,
        consumption: Math.round(20000 + Math.random() * 5000),
        solar: Math.round(15000 + Math.random() * 4000),
        efficiency: Math.round(60 + Math.random() * 30),
      }
    })
    setDailyData(days)

    // Generate predictions for next 12 hours
    const nextHours = Array.from({ length: 12 }, (_, i) => {
      const hour = (new Date().getHours() + i + 1) % 24
      const predicted = 1000 + Math.sin((hour / 24) * Math.PI * 2) * 500 + Math.random() * 300
      return {
        hour: `${hour}:00`,
        predicted: Math.round(predicted),
        confidence: 85 + Math.random() * 10,
      }
    })
    setPredictions(nextHours)
  }, [])

  const avgConsumption =
    hourlyData.length > 0 ? Math.round(hourlyData.reduce((sum, d) => sum + d.consumption, 0) / hourlyData.length) : 0
  const avgSolar =
    hourlyData.length > 0 ? Math.round(hourlyData.reduce((sum, d) => sum + d.solar, 0) / hourlyData.length) : 0
  const peakConsumption = hourlyData.length > 0 ? Math.max(...hourlyData.map((d) => d.consumption)) : 0

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Average Consumption
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-400">{avgConsumption}W</div>
            <p className="text-xs text-slate-500 mt-1">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Peak Consumption
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-400">{peakConsumption}W</div>
            <p className="text-xs text-slate-500 mt-1">Highest usage</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <TrendingDown className="w-4 h-4" />
              Average Solar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-400">{avgSolar}W</div>
            <p className="text-xs text-slate-500 mt-1">Last 24 hours</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="hourly" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800 border-slate-700">
          <TabsTrigger value="hourly" className="text-slate-300">
            Hourly
          </TabsTrigger>
          <TabsTrigger value="daily" className="text-slate-300">
            Daily
          </TabsTrigger>
          <TabsTrigger value="forecast" className="text-slate-300">
            Forecast
          </TabsTrigger>
        </TabsList>

        <TabsContent value="hourly" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Hourly Energy Flow</CardTitle>
              <CardDescription className="text-slate-400">
                Last 24 hours consumption vs solar generation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                    labelStyle={{ color: "#e2e8f0" }}
                  />
                  <Legend />
                  <Bar dataKey="consumption" fill="#f59e0b" name="Consumption" />
                  <Area type="monotone" dataKey="solar" fill="#10b981" stroke="#10b981" name="Solar Generation" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="daily" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Daily Energy Summary</CardTitle>
              <CardDescription className="text-slate-400">Last 7 days comparison</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                    labelStyle={{ color: "#e2e8f0" }}
                  />
                  <Legend />
                  <Bar dataKey="consumption" fill="#f59e0b" name="Consumption" />
                  <Bar dataKey="solar" fill="#10b981" name="Solar Generation" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecast" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Consumption Forecast</CardTitle>
              <CardDescription className="text-slate-400">Predicted consumption for next 12 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={predictions}>
                  <defs>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                    labelStyle={{ color: "#e2e8f0" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="predicted"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorPredicted)"
                    name="Predicted Consumption"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Forecast Confidence</CardTitle>
              <CardDescription className="text-slate-400">Model accuracy for predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {predictions.slice(0, 6).map((pred, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">{pred.hour}</span>
                    <div className="flex-1 mx-4 bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div className="bg-blue-500 h-full transition-all" style={{ width: `${pred.confidence}%` }}></div>
                    </div>
                    <span className="text-sm font-medium text-blue-400">{pred.confidence.toFixed(0)}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Insights */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Energy Insights</CardTitle>
          <CardDescription className="text-slate-400">AI-powered recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 bg-slate-700 rounded-lg border-l-4 border-emerald-500">
              <p className="text-sm text-slate-300">
                Your solar panels generated 15% more energy today. Consider scheduling high-consumption tasks during
                peak solar hours.
              </p>
            </div>
            <div className="p-3 bg-slate-700 rounded-lg border-l-4 border-orange-500">
              <p className="text-sm text-slate-300">
                Peak consumption occurs between 6-8 PM. Shifting non-essential loads could save up to 20% on energy
                costs.
              </p>
            </div>
            <div className="p-3 bg-slate-700 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm text-slate-300">
                Your AC unit is consuming 35% of total energy. Consider setting a higher temperature during peak hours.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
