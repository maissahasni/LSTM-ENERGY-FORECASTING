"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { useState, useEffect } from "react"

interface Device {
  id: number
  name: string
  room: string
  type: string
  power: number
  isOn: boolean
}

interface EnergyDashboardProps {
  solarGeneration: number
  consumption: number
  devices: Device[]
}

export default function EnergyDashboard({ solarGeneration, consumption, devices }: EnergyDashboardProps) {
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    setChartData((prev) => {
      const newData = [
        ...prev,
        {
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          solar: solarGeneration,
          consumption: consumption,
        },
      ]
      return newData.slice(-12)
    })
  }, [solarGeneration, consumption])

  const deviceConsumption = devices
    .map((d) => ({
      name: d.name,
      value: d.isOn ? d.power : 0,
    }))
    .filter((d) => d.value > 0)

  const COLORS = ["#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#8b5cf6", "#ec4899"]

  return (
    <div className="space-y-6">
      {/* Energy Flow Chart */}
      <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
        <h3 className="text-white font-semibold mb-4">Energy Flow (Last 12 readings)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
              labelStyle={{ color: "#e2e8f0" }}
            />
            <Legend />
            <Line type="monotone" dataKey="solar" stroke="#10b981" name="Solar Generation" strokeWidth={2} />
            <Line type="monotone" dataKey="consumption" stroke="#f59e0b" name="Consumption" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Device Consumption Breakdown */}
      {deviceConsumption.length > 0 && (
        <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
          <h3 className="text-white font-semibold mb-4">Device Consumption Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceConsumption}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}W`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {deviceConsumption.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                labelStyle={{ color: "#e2e8f0" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
          <p className="text-slate-400 text-sm mb-2">Active Devices</p>
          <p className="text-2xl font-bold text-emerald-400">
            {devices.filter((d) => d.isOn).length}/{devices.length}
          </p>
        </div>
        <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
          <p className="text-slate-400 text-sm mb-2">Energy Balance</p>
          <p
            className={`text-2xl font-bold ${(solarGeneration - consumption) >= 0 ? "text-emerald-400" : "text-red-400"}`}
          >
            {(solarGeneration - consumption).toFixed(0)}W
          </p>
        </div>
      </div>
    </div>
  )
}
