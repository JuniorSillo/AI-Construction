'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import type { MaterialEstimate } from '@/lib/mock-data'
import { Download, TrendingUp, Package, Ruler } from 'lucide-react'
import { UnitSystem, UNIT_CONFIGS, getAreaInSystem, formatCostPerArea } from '@/lib/units'

interface CostSummaryPanelProps {
  totalArea: number
  estimatedCostLow: number
  estimatedCostHigh: number
  materials: MaterialEstimate[]
  rooms?: { name: string; width: number; length: number }[]
  unitSystem?: UnitSystem
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

// Cost breakdown categories
const costBreakdown = [
  { name: 'Foundation', percentage: 15, color: 'bg-chart-1' },
  { name: 'Structure', percentage: 25, color: 'bg-chart-2' },
  { name: 'Electrical', percentage: 12, color: 'bg-chart-3' },
  { name: 'Plumbing', percentage: 10, color: 'bg-chart-4' },
  { name: 'Finishing', percentage: 28, color: 'bg-chart-5' },
  { name: 'Other', percentage: 10, color: 'bg-muted-foreground/50' },
]

export function CostSummaryPanel({
  totalArea,
  estimatedCostLow,
  estimatedCostHigh,
  materials,
  rooms = [],
  unitSystem = 'metric',
}: CostSummaryPanelProps) {
  const unitConfig = UNIT_CONFIGS[unitSystem]
  const displayArea = getAreaInSystem(totalArea, unitSystem)
  const averageCost = (estimatedCostLow + estimatedCostHigh) / 2
  const costPerUnit = totalArea > 0 ? Math.round(averageCost / displayArea) : 0

  const roomBreakdown = useMemo(() => {
    return rooms.map(room => {
      const roomArea = room.width * room.length
      return {
        name: room.name,
        area: getAreaInSystem(roomArea, unitSystem),
        percentage: totalArea > 0 ? Math.round(roomArea / totalArea * 100) : 0
      }
    }).sort((a, b) => b.area - a.area).slice(0, 5)
  }, [rooms, totalArea, unitSystem])

  return (
    <div className="flex h-full flex-col gap-3 overflow-auto">
      {/* Summary header */}
      <div className="rounded-lg bg-primary/5 border border-primary/10 p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-muted-foreground">Estimated Cost</span>
          <TrendingUp className="h-3.5 w-3.5 text-primary" />
        </div>
        <p className="text-xl font-bold text-foreground">
          {formatCurrency(estimatedCostLow)} – {formatCurrency(estimatedCostHigh)}
        </p>
        <p className="text-[10px] text-muted-foreground mt-1">
          ~{formatCurrency(costPerUnit)}/{unitConfig.area} based on current rates
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-border bg-card p-2.5">
          <div className="flex items-center gap-1.5 mb-1">
            <Ruler className="h-3 w-3 text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">Floor Area</span>
          </div>
          <p className="text-lg font-semibold">{displayArea.toFixed(1)} {unitConfig.area}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-2.5">
          <div className="flex items-center gap-1.5 mb-1">
            <Package className="h-3 w-3 text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">Materials</span>
          </div>
          <p className="text-lg font-semibold">{materials.length}</p>
        </div>
      </div>

      {/* Cost breakdown chart */}
      <Card className="border-border">
        <CardHeader className="pb-2 pt-3 px-3">
          <CardTitle className="text-xs font-medium text-muted-foreground">
            Cost Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="px-3 pb-3">
          {/* Visual bar */}
          <div className="flex h-3 rounded-full overflow-hidden mb-3">
            {costBreakdown.map((item) => (
              <div 
                key={item.name}
                className={`${item.color} transition-all`}
                style={{ width: `${item.percentage}%` }}
              />
            ))}
          </div>
          {/* Legend */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-1">
            {costBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                  <div className={`h-2 w-2 rounded-sm ${item.color}`} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-medium">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Room breakdown */}
      {roomBreakdown.length > 0 && (
        <Card className="border-border">
          <CardHeader className="pb-2 pt-3 px-3">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Room Areas
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-3 space-y-2">
            {roomBreakdown.map((room) => (
              <div key={room.name}>
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="text-foreground truncate max-w-[100px]">{room.name}</span>
                  <span className="text-muted-foreground">{room.area.toFixed(1)} {unitConfig.area}</span>
                </div>
                <Progress value={room.percentage} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Materials */}
      <Card className="border-border flex-1">
        <CardHeader className="pb-2 pt-3 px-3">
          <CardTitle className="text-xs font-medium text-muted-foreground">
            Material Estimates
          </CardTitle>
        </CardHeader>
        <CardContent className="px-3 pb-3">
          <div className="space-y-1.5">
            {materials.map((material) => (
              <div key={material.name} className="flex items-center justify-between py-1 border-b border-border/50 last:border-0">
                <span className="text-xs text-foreground">{material.name}</span>
                <span className="text-xs font-medium text-muted-foreground">
                  {material.quantity} {material.unit}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export button */}
      <Button variant="outline" className="w-full gap-2 h-9" size="sm">
        <Download className="h-3.5 w-3.5" />
        Export Report
      </Button>
    </div>
  )
}
