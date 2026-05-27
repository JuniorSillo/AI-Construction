'use client'

import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import type { Room } from '@/lib/mock-data'
import { GripVertical, Maximize2 } from 'lucide-react'
import { UnitSystem, formatArea, formatDimensions, getLengthInSystem, UNIT_CONFIGS } from '@/lib/units'

interface RoomBlockProps {
  room: Room
  scale: number
  isSelected?: boolean
  onClick?: () => void
  onDragEnd?: (id: string, x: number, y: number) => void
  onResize?: (id: string, width: number, length: number) => void
  isDraggable?: boolean
  unitSystem?: UnitSystem
}

export function RoomBlock({ 
  room, 
  scale, 
  isSelected, 
  onClick, 
  onDragEnd,
  onResize,
  isDraggable = true,
  unitSystem = 'metric'
}: RoomBlockProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [currentPos, setCurrentPos] = useState({ x: room.x, y: room.y })
  const [currentSize, setCurrentSize] = useState({ width: room.width, length: room.length })
  const blockRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setCurrentPos({ x: room.x, y: room.y })
    setCurrentSize({ width: room.width, length: room.length })
  }, [room.x, room.y, room.width, room.length])

  const width = currentSize.width * scale
  const height = currentSize.length * scale
  const left = currentPos.x * scale
  const top = currentPos.y * scale

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isDraggable) return
    e.preventDefault()
    e.stopPropagation()
    
    const rect = blockRef.current?.getBoundingClientRect()
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      })
    }
    setIsDragging(true)
  }

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    if (!isDraggable) return
    e.preventDefault()
    e.stopPropagation()
    setIsResizing(true)
  }

  useEffect(() => {
    if (!isDragging && !isResizing) return

    const handleMouseMove = (e: MouseEvent) => {
      const parent = blockRef.current?.parentElement
      if (!parent) return

      const parentRect = parent.getBoundingClientRect()

      if (isDragging) {
        const newX = Math.max(0, Math.round((e.clientX - parentRect.left - dragOffset.x) / scale))
        const newY = Math.max(0, Math.round((e.clientY - parentRect.top - dragOffset.y) / scale))
        setCurrentPos({ x: newX, y: newY })
      }

      if (isResizing) {
        const blockRect = blockRef.current?.getBoundingClientRect()
        if (blockRect) {
          const newWidth = Math.max(2, Math.round((e.clientX - blockRect.left) / scale))
          const newLength = Math.max(2, Math.round((e.clientY - blockRect.top) / scale))
          setCurrentSize({ width: newWidth, length: newLength })
        }
      }
    }

    const handleMouseUp = () => {
      if (isDragging && onDragEnd) {
        onDragEnd(room.id, currentPos.x, currentPos.y)
      }
      if (isResizing && onResize) {
        onResize(room.id, currentSize.width, currentSize.length)
      }
      setIsDragging(false)
      setIsResizing(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, isResizing, dragOffset, scale, onDragEnd, onResize, room.id, currentPos.x, currentPos.y, currentSize.width, currentSize.length])

  const area = currentSize.width * currentSize.length
  const unitConfig = UNIT_CONFIGS[unitSystem]
  
  // Formatted display values
  const displayWidth = getLengthInSystem(currentSize.width, unitSystem)
  const displayLength = getLengthInSystem(currentSize.length, unitSystem)
  const displayArea = unitSystem === 'imperial' ? area * 10.7639 : area

  return (
    <div
      ref={blockRef}
      onClick={onClick}
      className={cn(
        'absolute flex cursor-pointer select-none flex-col items-center justify-center rounded-sm transition-shadow',
        'border-2 border-foreground/20',
        'hover:shadow-lg hover:z-10',
        isDragging && 'opacity-80 shadow-xl z-20 cursor-grabbing',
        isResizing && 'z-20',
        isSelected && 'border-primary ring-2 ring-primary/30 z-10'
      )}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        left: `${left}px`,
        top: `${top}px`,
        backgroundColor: room.color,
      }}
    >
      {/* Drag handle */}
      {isDraggable && (
        <div 
          onMouseDown={handleMouseDown}
          className={cn(
            'absolute -top-0.5 left-1/2 -translate-x-1/2 -translate-y-full',
            'flex items-center justify-center rounded-t-sm px-2 py-0.5',
            'bg-foreground/10 opacity-0 transition-opacity cursor-grab',
            'group-hover:opacity-100 hover:opacity-100',
            (isSelected || isDragging) && 'opacity-100'
          )}
        >
          <GripVertical className="h-3 w-3 text-foreground/50" />
        </div>
      )}

      {/* Room content */}
      <div className="text-center pointer-events-none">
        <p className="text-xs font-semibold text-foreground/90 leading-tight">{room.name}</p>
        <p className="text-[10px] text-foreground/60 mt-0.5">
          {displayWidth.toFixed(1)} x {displayLength.toFixed(1)} {unitConfig.length}
        </p>
        <p className="text-[9px] text-foreground/50 font-medium">
          {displayArea.toFixed(1)} {unitConfig.area}
        </p>
      </div>

      {/* Resize handle */}
      {isDraggable && isSelected && (
        <div
          onMouseDown={handleResizeMouseDown}
          className="absolute -bottom-1 -right-1 h-4 w-4 cursor-se-resize rounded-sm bg-primary flex items-center justify-center"
        >
          <Maximize2 className="h-2.5 w-2.5 text-primary-foreground rotate-90" />
        </div>
      )}

      {/* Dimension labels on edges */}
      {isSelected && (
        <>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] font-medium text-primary whitespace-nowrap">
            {displayWidth.toFixed(1)} {unitConfig.length}
          </div>
          <div className="absolute -right-5 top-1/2 -translate-y-1/2 rotate-90 text-[9px] font-medium text-primary whitespace-nowrap">
            {displayLength.toFixed(1)} {unitConfig.length}
          </div>
        </>
      )}
    </div>
  )
}
