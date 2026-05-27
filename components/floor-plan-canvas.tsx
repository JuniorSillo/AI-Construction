'use client'

import { useMemo, useState, useRef, useCallback } from 'react'
import { RoomBlock } from './room-block'
import { Button } from '@/components/ui/button'
import type { Room } from '@/lib/mock-data'
import { ZoomIn, ZoomOut, Maximize, Grid3X3, RotateCcw } from 'lucide-react'
import { UnitSystem, formatArea, getAreaInSystem, getLengthInSystem, UNIT_CONFIGS } from '@/lib/units'

interface FloorPlanCanvasProps {
  rooms: Room[]
  scale?: number
  onRoomsChange?: (rooms: Room[]) => void
  isEditable?: boolean
  unitSystem?: UnitSystem
}

export function FloorPlanCanvas({ 
  rooms, 
  scale: initialScale = 35,
  onRoomsChange,
  isEditable = true,
  unitSystem = 'metric'
}: FloorPlanCanvasProps) {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [scale, setScale] = useState(initialScale)
  const [showGrid, setShowGrid] = useState(true)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const canvasSize = useMemo(() => {
    if (rooms.length === 0) return { width: 500, height: 400 }
    
    let maxX = 0
    let maxY = 0
    
    rooms.forEach((room) => {
      const roomEndX = room.x + room.width
      const roomEndY = room.y + room.length
      if (roomEndX > maxX) maxX = roomEndX
      if (roomEndY > maxY) maxY = roomEndY
    })
    
    return {
      width: Math.max(maxX * scale + 100, 500),
      height: Math.max(maxY * scale + 100, 400),
    }
  }, [rooms, scale])

  const totalArea = useMemo(() => {
    return rooms.reduce((sum, room) => sum + room.width * room.length, 0)
  }, [rooms])

  const unitConfig = UNIT_CONFIGS[unitSystem]
  const displayArea = getAreaInSystem(totalArea, unitSystem)

  const handleZoomIn = () => setScale(s => Math.min(s + 10, 80))
  const handleZoomOut = () => setScale(s => Math.max(s - 10, 15))
  const handleResetView = () => {
    setScale(initialScale)
    setPan({ x: 0, y: 0 })
  }

  const handleDragEnd = useCallback((id: string, x: number, y: number) => {
    if (!onRoomsChange) return
    const newRooms = rooms.map(room => 
      room.id === id ? { ...room, x, y } : room
    )
    onRoomsChange(newRooms)
  }, [rooms, onRoomsChange])

  const handleResize = useCallback((id: string, width: number, length: number) => {
    if (!onRoomsChange) return
    const newRooms = rooms.map(room => 
      room.id === id ? { ...room, width, length } : room
    )
    onRoomsChange(newRooms)
  }, [rooms, onRoomsChange])

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.target === containerRef.current || (e.target as HTMLElement).classList.contains('canvas-bg')) {
      setSelectedRoom(null)
      if (e.button === 0 && e.shiftKey) {
        setIsPanning(true)
        setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
      }
    }
  }

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y })
    }
  }

  const handleCanvasMouseUp = () => {
    setIsPanning(false)
  }

  if (rooms.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/20">
        <div className="flex flex-col items-center text-center px-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Grid3X3 className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium text-foreground mb-1">No floor plan yet</p>
          <p className="text-sm text-muted-foreground max-w-xs">
            Describe your building idea and click Generate to create a floor plan
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-card overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border bg-muted/30 px-3 py-2">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={handleZoomOut} className="h-7 w-7 p-0">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center text-xs text-muted-foreground">{Math.round(scale / initialScale * 100)}%</span>
          <Button variant="ghost" size="sm" onClick={handleZoomIn} className="h-7 w-7 p-0">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <div className="mx-2 h-4 w-px bg-border" />
          <Button 
            variant={showGrid ? "secondary" : "ghost"} 
            size="sm" 
            onClick={() => setShowGrid(!showGrid)} 
            className="h-7 w-7 p-0"
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleResetView} className="h-7 w-7 p-0">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{rooms.length} rooms</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span className="font-medium text-foreground">{displayArea.toFixed(1)} {unitConfig.area} total</span>
        </div>
      </div>

      {/* Canvas */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-auto p-4"
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseUp}
      >
        <div 
          className="canvas-bg relative mx-auto rounded-lg transition-transform"
          style={{
            width: `${canvasSize.width}px`,
            height: `${canvasSize.height}px`,
            transform: `translate(${pan.x}px, ${pan.y}px)`,
            backgroundColor: '#fafafa',
            backgroundImage: showGrid 
              ? `
                linear-gradient(to right, #e5e5e5 1px, transparent 1px),
                linear-gradient(to bottom, #e5e5e5 1px, transparent 1px)
              `
              : 'none',
            backgroundSize: `${scale}px ${scale}px`,
          }}
        >
          {/* Compass */}
          <div className="absolute top-3 right-3 flex flex-col items-center text-xs text-muted-foreground">
            <span className="font-semibold">N</span>
            <div className="h-6 w-px bg-muted-foreground/30" />
          </div>

          {/* Scale indicator */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <div className="h-0.5 w-8 bg-muted-foreground/50" />
            <span>{getLengthInSystem(1, unitSystem).toFixed(1)} {unitConfig.length}</span>
          </div>

          {/* Rooms */}
          <div className="absolute inset-6">
            {rooms.map((room) => (
              <RoomBlock
                key={room.id}
                room={room}
                scale={scale}
                isSelected={selectedRoom === room.id}
                onClick={() => setSelectedRoom(room.id === selectedRoom ? null : room.id)}
                onDragEnd={isEditable ? handleDragEnd : undefined}
                onResize={isEditable ? handleResize : undefined}
                isDraggable={isEditable}
                unitSystem={unitSystem}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Help text */}
      <div className="border-t border-border bg-muted/20 px-3 py-1.5 text-[10px] text-muted-foreground">
        Click a room to select. Drag to move. Resize from corner handle. Hold Shift + drag to pan.
      </div>
    </div>
  )
}
