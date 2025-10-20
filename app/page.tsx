"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import HouseVisualization from "@/components/house-visualization"
import EnergyDashboard from "@/components/energy-dashboard"
import DeviceControl from "@/components/device-control"
import SolarPanel from "@/components/solar-panel"
import DeviceStatusMonitor from "@/components/device-status-monitor"
import DeviceScheduler from "@/components/device-scheduler"
import AdvancedAnalytics from "@/components/advanced-analytics"

export default function Home() {
  const [devices, setDevices] = useState([
    { id: 1, name: "Living Room Light", room: "living-room", type: "light", power: 60, isOn: true },
    { id: 2, name: "Kitchen Appliance", room: "kitchen", type: "appliance", power: 1500, isOn: false },
    { id: 3, name: "Bedroom AC", room: "bedroom", type: "ac", power: 2000, isOn: true },
    { id: 4, name: "Bathroom Heater", room: "bathroom", type: "heater", power: 3000, isOn: false },
  ])

  const [solarGeneration, setSolarGeneration] = useState(2500)
  const [gridConsumption, setGridConsumption] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      const totalConsumption = devices.reduce((sum, device) => sum + (device.isOn ? device.power : 0), 0)
      setGridConsumption(totalConsumption)

      // Simulate solar generation variation
      setSolarGeneration((prev) => {
        const variation = (Math.random() - 0.5) * 500
        return Math.max(0, Math.min(3500, prev + variation))
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [devices])

  const toggleDevice = (id: number) => {
    setDevices(devices.map((device) => (device.id === id ? { ...device, isOn: !device.isOn } : device)))
  }

  const totalConsumption = devices.reduce((sum, device) => sum + (device.isOn ? device.power : 0), 0)
  const netEnergy = solarGeneration - totalConsumption

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Smart Home Energy Twin</h1>
          <p className="text-slate-400">Real-time monitoring and control of your smart home devices</p>
        </div>

        {/* Energy Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">Solar Generation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-400">{solarGeneration.toFixed(0)}W</div>
              <p className="text-xs text-slate-500 mt-1">Current output</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">Consumption</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-400">{totalConsumption}W</div>
              <p className="text-xs text-slate-500 mt-1">{devices.filter((d) => d.isOn).length} devices active</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">Net Energy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${netEnergy >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                {netEnergy.toFixed(0)}W
              </div>
              <p className="text-xs text-slate-500 mt-1">{netEnergy >= 0 ? "Surplus" : "Deficit"}</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-300">Efficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">
                {totalConsumption > 0 ? ((solarGeneration / totalConsumption) * 100).toFixed(0) : 0}%
              </div>
              <p className="text-xs text-slate-500 mt-1">Solar coverage</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <DeviceStatusMonitor devices={devices} />
          </div>
          <div>
            <DeviceScheduler />
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800 border-slate-700">
            <TabsTrigger value="overview" className="text-slate-300">
              Overview
            </TabsTrigger>
            <TabsTrigger value="devices" className="text-slate-300">
              Devices
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-slate-300">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="advanced" className="text-slate-300">
              Advanced
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">House Visualization</CardTitle>
                    <CardDescription className="text-slate-400">Interactive 3D view of your smart home</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <HouseVisualization devices={devices} />
                  </CardContent>
                </Card>
              </div>
              <div>
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Solar Panels</CardTitle>
                    <CardDescription className="text-slate-400">Energy generation status</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SolarPanel generation={solarGeneration} maxCapacity={3500} />
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="devices" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Device Control</CardTitle>
                <CardDescription className="text-slate-400">Manage and monitor all connected devices</CardDescription>
              </CardHeader>
              <CardContent>
                <DeviceControl devices={devices} onToggleDevice={toggleDevice} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Energy Analytics</CardTitle>
                <CardDescription className="text-slate-400">Real-time energy monitoring and insights</CardDescription>
              </CardHeader>
              <CardContent>
                <EnergyDashboard solarGeneration={solarGeneration} consumption={totalConsumption} devices={devices} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-6">
            <AdvancedAnalytics devices={devices} solarGeneration={solarGeneration} consumption={totalConsumption} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
