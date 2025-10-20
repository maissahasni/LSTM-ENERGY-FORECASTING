"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Plus, Trash2 } from "lucide-react"

interface ScheduledTask {
  id: string
  deviceName: string
  action: "on" | "off"
  time: string
  daysOfWeek: string[]
  enabled: boolean
}

export default function DeviceScheduler() {
  const [schedules, setSchedules] = useState<ScheduledTask[]>([
    {
      id: "1",
      deviceName: "Living Room Light",
      action: "on",
      time: "07:00",
      daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      enabled: true,
    },
    {
      id: "2",
      deviceName: "Bedroom AC",
      action: "off",
      time: "22:00",
      daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      enabled: true,
    },
  ])

  const deleteSchedule = (id: string) => {
    setSchedules(schedules.filter((s) => s.id !== id))
  }

  const toggleSchedule = (id: string) => {
    setSchedules(schedules.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)))
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Device Schedules
            </CardTitle>
            <CardDescription className="text-slate-400">Automate device control</CardDescription>
          </div>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Schedule
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {schedules.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-4">No schedules configured</p>
          ) : (
            schedules.map((schedule) => (
              <div
                key={schedule.id}
                className="flex items-center justify-between p-3 bg-slate-700 rounded-lg border border-slate-600 hover:border-slate-500 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-white">{schedule.deviceName}</h4>
                    <Badge
                      variant={schedule.action === "on" ? "default" : "secondary"}
                      className={schedule.action === "on" ? "bg-emerald-600" : "bg-red-600"}
                    >
                      Turn {schedule.action.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{schedule.time}</span>
                    <span>•</span>
                    <span>{schedule.daysOfWeek.join(", ")}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={schedule.enabled}
                    onChange={() => toggleSchedule(schedule.id)}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteSchedule(schedule.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-950"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
