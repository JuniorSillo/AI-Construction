'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Sparkles, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface IdeaInputBoxProps {
  value: string
  onChange: (value: string) => void
  onGenerate: () => void
  isGenerating?: boolean
}

const templateSuggestions = [
  { label: '3BR House', prompt: '3 bedroom house with 2 bathrooms, open-plan kitchen and living, garage, and backyard patio' },
  { label: 'Studio Apt', prompt: 'Modern studio apartment with kitchenette, bathroom, and combined living/sleeping area with balcony' },
  { label: 'Office', prompt: 'Open office space with 2 meeting rooms, kitchen/break room, and reception area' },
  { label: 'Retail', prompt: 'Retail store with display area, fitting rooms, storage room, and checkout counter' },
]

const quickAddRooms = [
  'bedroom',
  'bathroom', 
  'kitchen',
  'living room',
  'garage',
  'office',
  'dining room',
  'laundry',
]

export function IdeaInputBox({ value, onChange, onGenerate, isGenerating }: IdeaInputBoxProps) {
  const [showTemplates, setShowTemplates] = useState(false)
  const [showQuickAdd, setShowQuickAdd] = useState(false)

  const handleTemplateClick = (prompt: string) => {
    onChange(prompt)
    setShowTemplates(false)
  }

  const handleQuickAdd = (room: string) => {
    const separator = value.trim() && !value.trim().endsWith(',') ? ', ' : ''
    onChange(value.trim() + separator + room)
  }

  const charCount = value.length
  const isNearLimit = charCount > 400
  const isOverLimit = charCount > 500

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Header with templates toggle */}
      <div className="flex items-center justify-between">
        <Label htmlFor="building-idea" className="text-sm font-medium flex items-center gap-1.5">
          <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
          Describe your building
        </Label>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-6 text-xs px-2 gap-1"
          onClick={() => setShowTemplates(!showTemplates)}
        >
          Templates
          {showTemplates ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        </Button>
      </div>

      {/* Template suggestions */}
      {showTemplates && (
        <div className="flex flex-wrap gap-1.5 p-2 rounded-lg bg-muted/50 border border-border">
          {templateSuggestions.map((template) => (
            <Badge 
              key={template.label}
              variant="secondary"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={() => handleTemplateClick(template.prompt)}
            >
              {template.label}
            </Badge>
          ))}
        </div>
      )}

      {/* Main textarea */}
      <div className="relative flex-1">
        <Textarea
          id="building-idea"
          placeholder="Describe your building... e.g. 'Modern 3 bedroom house with open kitchen, 2 bathrooms, garage, and home office'"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "h-full min-h-[180px] resize-none border-input bg-background text-sm leading-relaxed",
            isOverLimit && "border-destructive focus-visible:ring-destructive"
          )}
        />
        <div className={cn(
          "absolute bottom-2 right-2 text-[10px]",
          isOverLimit ? "text-destructive" : isNearLimit ? "text-amber-500" : "text-muted-foreground"
        )}>
          {charCount}/500
        </div>
      </div>

      {/* Quick add rooms */}
      <div>
        <button 
          type="button"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mb-1.5"
          onClick={() => setShowQuickAdd(!showQuickAdd)}
        >
          Quick add
          {showQuickAdd ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        </button>
        {showQuickAdd && (
          <div className="flex flex-wrap gap-1">
            {quickAddRooms.map((room) => (
              <Badge 
                key={room}
                variant="outline"
                className="cursor-pointer text-[10px] py-0 hover:bg-muted transition-colors"
                onClick={() => handleQuickAdd(room)}
              >
                + {room}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Generate button */}
      <Button 
        onClick={onGenerate} 
        disabled={isGenerating || !value.trim() || isOverLimit}
        className="gap-2 h-10"
      >
        {isGenerating ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Generate Floor Plan
          </>
        )}
      </Button>

      {/* Tips */}
      <p className="text-[10px] text-muted-foreground leading-relaxed">
        Tip: Include room counts, sizes, and special features for better results
      </p>
    </div>
  )
}
