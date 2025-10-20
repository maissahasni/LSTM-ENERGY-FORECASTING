"use client"

interface SolarPanelProps {
  generation: number
  maxCapacity: number
}

export default function SolarPanel({ generation, maxCapacity }: SolarPanelProps) {
  const percentage = (generation / maxCapacity) * 100

  return (
    <div className="space-y-4">
      {/* Solar Panel Visualization */}
      <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="aspect-square bg-slate-800 rounded border border-slate-600 flex items-center justify-center"
              style={{
                opacity: i / 6 < percentage / 100 ? 1 : 0.3,
                backgroundColor: i / 6 < percentage / 100 ? "#fbbf24" : "#1e293b",
              }}
            >
              <span className="text-xs text-slate-400">Panel</span>
            </div>
          ))}
        </div>

        {/* Generation Stats */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400">Current Output</span>
            <span className="font-bold text-emerald-400">{generation.toFixed(0)}W</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400">Capacity</span>
            <span className="font-bold text-slate-300">{maxCapacity}W</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400">Efficiency</span>
            <span className="font-bold text-blue-400">{percentage.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden border border-slate-600">
          <div
            className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-slate-500 text-center">{percentage.toFixed(0)}% of maximum capacity</p>
      </div>
    </div>
  )
}
