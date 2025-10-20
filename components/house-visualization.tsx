"use client"

interface Device {
  id: number
  name: string
  room: string
  type: string
  power: number
  isOn: boolean
}

interface HouseVisualizationProps {
  devices: Device[]
}

export default function HouseVisualization({ devices }: HouseVisualizationProps) {
  const rooms = [
    { id: "living-room", name: "Living Room", x: 20, y: 20, width: 35, height: 35 },
    { id: "kitchen", name: "Kitchen", x: 60, y: 20, width: 35, height: 35 },
    { id: "bedroom", name: "Bedroom", x: 20, y: 60, width: 35, height: 35 },
    { id: "bathroom", name: "Bathroom", x: 60, y: 60, width: 35, height: 35 },
  ]

  const getRoomDevices = (roomId: string) => devices.filter((d) => d.room === roomId)
  const getRoomColor = (roomId: string) => {
    const roomDevices = getRoomDevices(roomId)
    const activeDevices = roomDevices.filter((d) => d.isOn).length
    if (activeDevices === 0) return "#1e293b"
    if (activeDevices === roomDevices.length) return "#dc2626"
    return "#f59e0b"
  }

  return (
    <div className="w-full bg-slate-900 rounded-lg p-6 border border-slate-700">
      <svg viewBox="0 0 100 100" className="w-full h-auto" style={{ aspectRatio: "1" }}>
        {/* Roof */}
        <polygon points="50,5 95,35 5,35" fill="#10b981" opacity="0.8" />

        {/* Rooms */}
        {rooms.map((room) => (
          <g key={room.id}>
            <rect
              x={room.x}
              y={room.y}
              width={room.width}
              height={room.height}
              fill={getRoomColor(room.id)}
              stroke="#64748b"
              strokeWidth="1"
              rx="2"
            />
            <text
              x={room.x + room.width / 2}
              y={room.y + room.height / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#e2e8f0"
              fontSize="6"
              fontWeight="bold"
            >
              {room.name}
            </text>
            <text
              x={room.x + room.width / 2}
              y={room.y + room.height / 2 + 6}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#94a3b8"
              fontSize="4"
            >
              {getRoomDevices(room.id).filter((d) => d.isOn).length}/{getRoomDevices(room.id).length} active
            </text>
          </g>
        ))}

        {/* Solar Panels on Roof */}
        <rect x="15" y="8" width="8" height="8" fill="#fbbf24" opacity="0.9" rx="1" />
        <rect x="28" y="8" width="8" height="8" fill="#fbbf24" opacity="0.9" rx="1" />
        <rect x="41" y="8" width="8" height="8" fill="#fbbf24" opacity="0.9" rx="1" />
        <rect x="54" y="8" width="8" height="8" fill="#fbbf24" opacity="0.9" rx="1" />
        <rect x="67" y="8" width="8" height="8" fill="#fbbf24" opacity="0.9" rx="1" />
        <rect x="80" y="8" width="8" height="8" fill="#fbbf24" opacity="0.9" rx="1" />
      </svg>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-700 rounded"></div>
          <span className="text-slate-400">No devices active</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500 rounded"></div>
          <span className="text-slate-400">Partial activity</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-600 rounded"></div>
          <span className="text-slate-400">All devices active</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-400 rounded"></div>
          <span className="text-slate-400">Solar panels</span>
        </div>
      </div>
    </div>
  )
}
