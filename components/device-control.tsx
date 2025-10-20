"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

interface Device {
  id: number
  name: string
  room: string
  type: string
  power: number
  isOn: boolean
}

interface DeviceControlProps {
  devices: Device[]
  onToggleDevice: (id: number) => void
}

export default function DeviceControl({ devices, onToggleDevice }: DeviceControlProps) {
  const [expandedDevice, setExpandedDevice] = useState<number | null>(null)

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "light":
        return "💡"
      case "appliance":
        return "🍳"
      case "ac":
        return "❄️"
      case "heater":
        return "🔥"
      default:
        return "⚙️"
    }
  }

  const getRoomLabel = (room: string) => {
    return room
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  const devicesByRoom = devices.reduce(
    (acc, device) => {
      if (!acc[device.room]) acc[device.room] = []
      acc[device.room].push(device)
      return acc
    },
    {} as Record<string, Device[]>,
  )

  return (
    <div className="space-y-6">
      {Object.entries(devicesByRoom).map(([room, roomDevices]) => {
        const activeCount = roomDevices.filter((d) => d.isOn).length
        return (
          <div key={room} className="space-y-3">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-lg font-semibold text-white">{getRoomLabel(room)}</h3>
              <Badge variant="outline" className="text-slate-300">
                {activeCount}/{roomDevices.length} active
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roomDevices.map((device) => (
                <Card
                  key={device.id}
                  className="bg-slate-700 border-slate-600 p-4 transition-all hover:border-slate-500"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <span className="text-2xl">{getDeviceIcon(device.type)}</span>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{device.name}</h3>
                        <p className="text-xs text-slate-400 mt-1">
                          {device.isOn ? "Active" : "Inactive"} • {device.power}W rated
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={device.isOn ? "default" : "secondary"}
                      className={device.isOn ? "bg-emerald-600" : "bg-slate-600"}
                    >
                      {device.isOn ? "On" : "Off"}
                    </Badge>
                  </div>

                  <div className="mb-4 p-3 bg-slate-800 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-400">Current Draw</span>
                      <span className={`font-bold text-lg ${device.isOn ? "text-orange-400" : "text-slate-500"}`}>
                        {device.isOn ? device.power : 0}W
                      </span>
                    </div>
                    <div className="mt-2 w-full bg-slate-900 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${device.isOn ? "bg-orange-500" : "bg-slate-700"}`}
                        style={{ width: device.isOn ? "100%" : "0%" }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => onToggleDevice(device.id)}
                      className={`flex-1 ${device.isOn ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700"}`}
                    >
                      {device.isOn ? "Turn Off" : "Turn On"}
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setExpandedDevice(expandedDevice === device.id ? null : device.id)}
                      className="border-slate-600 hover:bg-slate-600"
                    >
                      {expandedDevice === device.id ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {expandedDevice === device.id && (
                    <div className="mt-4 pt-4 border-t border-slate-600 space-y-3">
                      <div className="text-sm text-slate-400">
                        <p>Device ID: {device.id}</p>
                        <p>Type: {device.type}</p>
                        <p>Max Power: {device.power}W</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 border-slate-600 text-slate-300 bg-transparent"
                        >
                          Schedule
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 border-slate-600 text-slate-300 bg-transparent"
                        >
                          History
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
