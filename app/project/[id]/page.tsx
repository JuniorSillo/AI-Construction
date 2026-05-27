'use client'

import { use, useState, useCallback } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { IdeaInputBox } from '@/components/idea-input-box'
import { FloorPlanCanvas } from '@/components/floor-plan-canvas'
import { CostSummaryPanel } from '@/components/cost-summary-panel'
import { KeyboardShortcutsDialog, useKeyboardShortcuts } from '@/components/keyboard-shortcuts'
import { mockProjects, materialEstimates, type Room } from '@/lib/mock-data'
import { Building2, ArrowLeft, Save, Clock, CheckCircle2, Keyboard, HelpCircle } from 'lucide-react'
import { UnitSelector } from '@/components/unit-selector'
import { useUnits } from '@/components/unit-provider'
import { formatArea, formatCostPerArea, getAreaInSystem } from '@/lib/units'

// Parse description and generate intelligent room layout
function generateRoomsFromDescription(description: string): Room[] {
  const rooms: Room[] = []
  const desc = description.toLowerCase()
  let roomId = 1

  // Smart layout algorithm
  const roomSpecs: { name: string; baseWidth: number; baseLength: number; color: string; keywords: string[] }[] = [
    { name: 'Living Room', baseWidth: 6, baseLength: 5, color: '#E8F4F8', keywords: ['living', 'lounge', 'family room'] },
    { name: 'Kitchen', baseWidth: 4, baseLength: 4, color: '#FFF4E6', keywords: ['kitchen', 'cook'] },
    { name: 'Dining Room', baseWidth: 4, baseLength: 4, color: '#FEF3C7', keywords: ['dining', 'eat'] },
    { name: 'Garage', baseWidth: 6, baseLength: 5, color: '#F1F5F9', keywords: ['garage', 'car', 'parking'] },
    { name: 'Office', baseWidth: 4, baseLength: 3, color: '#ECFDF5', keywords: ['office', 'study', 'work'] },
    { name: 'Laundry', baseWidth: 2, baseLength: 2, color: '#F3E8FF', keywords: ['laundry', 'utility'] },
    { name: 'Pantry', baseWidth: 2, baseLength: 2, color: '#FEF9C3', keywords: ['pantry', 'storage'] },
    { name: 'Patio', baseWidth: 5, baseLength: 4, color: '#D1FAE5', keywords: ['patio', 'deck', 'backyard', 'outdoor'] },
  ]

  // Grid-based layout
  let grid: { x: number; y: number; row: number }[] = []
  let currentRow = 0
  let currentX = 0
  const maxWidth = 16

  const addRoom = (name: string, width: number, length: number, color: string) => {
    if (currentX + width > maxWidth) {
      const maxYInRow = Math.max(...grid.filter(g => g.row === currentRow).map(g => {
        const room = rooms.find(r => r.x === g.x && r.y === g.y)
        return room ? room.y + room.length : 0
      }), 0)
      currentRow++
      currentX = 0
      grid.push({ x: currentX, y: maxYInRow, row: currentRow })
    }

    const y = currentRow === 0 ? 0 : Math.max(...rooms.filter(r => r.x < currentX + width && r.x + r.width > currentX).map(r => r.y + r.length), 0)

    rooms.push({ id: String(roomId++), name, width, length, x: currentX, y, color })
    grid.push({ x: currentX, y, row: currentRow })
    currentX += width
  }

  // Parse open-plan
  if (desc.includes('open') && (desc.includes('kitchen') || desc.includes('living'))) {
    addRoom('Open Living/Kitchen', 8, 6, '#E8F4F8')
  } else {
    for (const spec of roomSpecs) {
      if (spec.keywords.some(kw => desc.includes(kw))) {
        addRoom(spec.name, spec.baseWidth, spec.baseLength, spec.color)
      }
    }
  }

  // Handle bedrooms
  const bedroomMatch = desc.match(/(\d+)\s*(?:bed(?:room)?s?|br)/i)
  const bedroomCount = bedroomMatch ? Math.min(parseInt(bedroomMatch[1]), 5) : 0

  if (bedroomCount > 0) {
    addRoom('Master Bedroom', 5, 4, '#F0E8FF')
    for (let i = 1; i < bedroomCount; i++) {
      addRoom(`Bedroom ${i + 1}`, 4, 4, '#E8FFE8')
    }
  }

  // Handle bathrooms
  const bathroomMatch = desc.match(/(\d+)\s*(?:bath(?:room)?s?)/i)
  const bathroomCount = bathroomMatch ? Math.min(parseInt(bathroomMatch[1]), 4) : (bedroomCount > 0 ? Math.ceil(bedroomCount / 2) : 1)

  for (let i = 0; i < bathroomCount; i++) {
    addRoom(i === 0 && bedroomCount > 0 ? 'En-suite' : `Bathroom ${i + 1}`, 3, 2, '#E8F0FF')
  }

  // Default if nothing parsed
  if (rooms.length === 0) {
    rooms.push(
      { id: '1', name: 'Living Room', width: 5, length: 4, x: 0, y: 0, color: '#E8F4F8' },
      { id: '2', name: 'Bedroom', width: 4, length: 4, x: 5, y: 0, color: '#F0E8FF' },
      { id: '3', name: 'Kitchen', width: 3, length: 3, x: 0, y: 4, color: '#FFF4E6' },
      { id: '4', name: 'Bathroom', width: 3, length: 2, x: 3, y: 4, color: '#E8F0FF' }
    )
  }

  return rooms
}

function calculateTotalArea(rooms: Room[]): number {
  return rooms.reduce((total, room) => total + room.width * room.length, 0)
}

function calculateCostEstimate(totalArea: number): { low: number; high: number } {
  const costPerSqm = { low: 1200, high: 1800 }
  return { low: totalArea * costPerSqm.low, high: totalArea * costPerSqm.high }
}

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const isNew = id === 'new'
  const existingProject = !isNew ? mockProjects.find(p => p.id === id) : null

  const [description, setDescription] = useState(existingProject?.description || '')
  const [rooms, setRooms] = useState<Room[]>(existingProject?.rooms || [])
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(existingProject ? new Date() : null)
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [showShortcuts, setShowShortcuts] = useState(false)
  const { unitSystem, config } = useUnits()

  const totalArea = calculateTotalArea(rooms)
  const costEstimate = calculateCostEstimate(totalArea)

  const handleGenerate = useCallback(() => {
    if (!description.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      const generatedRooms = generateRoomsFromDescription(description)
      setRooms(generatedRooms)
      setIsGenerating(false)
      setHasChanges(true)
    }, 1200)
  }, [description])

  const handleRoomsChange = useCallback((newRooms: Room[]) => {
    setRooms(newRooms)
    setHasChanges(true)
  }, [])

  const handleSave = useCallback(() => {
    setLastSaved(new Date())
    setHasChanges(false)
  }, [])

  const handleDeleteRoom = useCallback(() => {
    if (!selectedRoom) return
    setRooms(rooms.filter(r => r.id !== selectedRoom))
    setSelectedRoom(null)
    setHasChanges(true)
  }, [selectedRoom, rooms])

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onGenerate: handleGenerate,
    onSave: handleSave,
    onDeselect: () => setSelectedRoom(null),
    onDelete: handleDeleteRoom,
    onShowHelp: () => setShowShortcuts(true),
  })

  return (
    <TooltipProvider>
      <div className="flex h-screen flex-col bg-background">
        {/* Header */}
        <header className="flex h-14 items-center justify-between border-b border-border px-4 bg-card">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-4 w-4 text-primary" />
              </div>
              <div>
                <span className="font-medium text-sm">
                  {isNew ? 'New Project' : existingProject?.name || 'Project'}
                </span>
                {existingProject?.type && (
                  <Badge variant="secondary" className="ml-2 text-[10px] px-1.5 py-0">
                    {existingProject.type}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Unit selector */}
            <UnitSelector />

            {/* Keyboard shortcuts button */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={() => setShowShortcuts(true)}
                >
                  <Keyboard className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Keyboard shortcuts (?)</p>
              </TooltipContent>
            </Tooltip>

            <div className="h-4 w-px bg-border" />

            {lastSaved && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                {hasChanges ? (
                  <>
                    <Clock className="h-3 w-3" />
                    <span>Unsaved</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3 w-3 text-green-500" />
                    <span>Saved</span>
                  </>
                )}
              </div>
            )}
            <Button size="sm" className="gap-2" disabled={rooms.length === 0} onClick={handleSave}>
              <Save className="h-4 w-4" />
              Save
            </Button>
          </div>
        </header>

        {/* 3-Column Workspace */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Panel - Input */}
          <div className="w-80 flex-shrink-0 border-r border-border bg-card/50 p-4">
            <IdeaInputBox
              value={description}
              onChange={setDescription}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>

          {/* Center Panel - Floor Plan */}
          <div className="flex-1 overflow-hidden p-4 bg-muted/20">
            <FloorPlanCanvas 
              rooms={rooms} 
              onRoomsChange={handleRoomsChange}
              isEditable={true}
              unitSystem={unitSystem}
            />
          </div>

          {/* Right Panel - Insights */}
          <div className="w-72 flex-shrink-0 border-l border-border bg-card/50 p-4">
            {rooms.length > 0 ? (
              <CostSummaryPanel
                totalArea={totalArea}
                estimatedCostLow={costEstimate.low}
                estimatedCostHigh={costEstimate.high}
                materials={materialEstimates}
                rooms={rooms}
                unitSystem={unitSystem}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/20 px-4">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                    <Building2 className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium text-foreground mb-1">No estimates yet</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Generate a floor plan to see cost breakdowns and material estimates
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
                    <HelpCircle className="h-3 w-3" />
                    Press ? for keyboard shortcuts
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Keyboard Shortcuts Dialog */}
        <KeyboardShortcutsDialog 
          open={showShortcuts} 
          onOpenChange={setShowShortcuts} 
        />
      </div>
    </TooltipProvider>
  )
}
