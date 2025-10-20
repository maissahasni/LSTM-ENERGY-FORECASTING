"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Device {
  id: number
  name: string
  room: string
  type: string
  power: number
  isOn: boolean
}

interface DeviceStatusMonitorProps {
  devices: Device[]
}

export default function DeviceStatusMonitor({ devices }: DeviceStatusMonitorProps) {
  const [statusHistory, setStatusHistory] = useState<Array<{ timestamp: string; activeCount: number }>>([])
  const [totalEnergyUsed, setTotalEnergyUsed] = useState(0)

  useEffect(() => {
    const activeCount = devices.filter((d) => d.isOn).length
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })

    setStatusHistory((prev) => {
      const updated = [...prev, { timestamp, activeCount }]
      return updated.slice(-10)
    })

    const totalPower = devices.reduce((sum, device) => sum + (device.isOn ? device.power : 0), 0)
    setTotalEnergyUsed(totalPower)
  }, [devices])

  const activeDevices = devices.filter((d) => d.isOn)
  const inactiveDevices = devices.filter((d) => !d.isOn)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Real-time Status */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-white">Real-time Status</CardTitle>
          <CardDescription className="text-slate-400">Live device monitoring</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">Active Devices</span>
              <Badge className="bg-emerald-600">{activeDevices.length}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">Inactive Devices</span>
              <Badge variant="secondary" className="bg-slate-600">
                {inactiveDevices.length}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">Total Power Draw</span>
              <span className="font-bold text-orange-400">{totalEnergyUsed}W</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-700">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-slate-400">System monitoring active</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Timeline */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-white">Activity Timeline</CardTitle>
          <CardDescription className="text-slate-400">Last 10 status changes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {statusHistory.length === 0 ? (
              <p className="text-sm text-slate-500">No activity yet</p>
            ) : (
              statusHistory.map((entry, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm p-2 bg-slate-700 rounded">
                  <span className="text-slate-400">{entry.timestamp}</span>
                  <Badge variant="outline" className="text-slate-300">
                    {entry.activeCount} active
                  </Badge>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
