'use client'

import { useEffect, useCallback } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Kbd } from '@/components/ui/kbd'

interface KeyboardShortcutsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const shortcuts = [
  { keys: ['G'], description: 'Generate floor plan' },
  { keys: ['S'], description: 'Save project' },
  { keys: ['R'], description: 'Reset view' },
  { keys: ['+'], description: 'Zoom in' },
  { keys: ['-'], description: 'Zoom out' },
  { keys: ['Esc'], description: 'Deselect room' },
  { keys: ['Delete'], description: 'Remove selected room' },
  { keys: ['?'], description: 'Show keyboard shortcuts' },
]

export function KeyboardShortcutsDialog({ open, onOpenChange }: KeyboardShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcuts</DialogTitle>
          <DialogDescription>
            Quick actions to speed up your workflow
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2 py-4">
          {shortcuts.map((shortcut) => (
            <div
              key={shortcut.description}
              className="flex items-center justify-between py-1.5 border-b border-border last:border-0"
            >
              <span className="text-sm text-muted-foreground">{shortcut.description}</span>
              <div className="flex gap-1">
                {shortcut.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

interface UseKeyboardShortcutsOptions {
  onGenerate?: () => void
  onSave?: () => void
  onResetView?: () => void
  onZoomIn?: () => void
  onZoomOut?: () => void
  onDeselect?: () => void
  onDelete?: () => void
  onShowHelp?: () => void
  enabled?: boolean
}

export function useKeyboardShortcuts({
  onGenerate,
  onSave,
  onResetView,
  onZoomIn,
  onZoomOut,
  onDeselect,
  onDelete,
  onShowHelp,
  enabled = true,
}: UseKeyboardShortcutsOptions) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Don't trigger shortcuts when typing in inputs
    const target = e.target as HTMLElement
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
      return
    }

    const key = e.key.toLowerCase()

    switch (key) {
      case 'g':
        e.preventDefault()
        onGenerate?.()
        break
      case 's':
        e.preventDefault()
        onSave?.()
        break
      case 'r':
        e.preventDefault()
        onResetView?.()
        break
      case '+':
      case '=':
        e.preventDefault()
        onZoomIn?.()
        break
      case '-':
        e.preventDefault()
        onZoomOut?.()
        break
      case 'escape':
        e.preventDefault()
        onDeselect?.()
        break
      case 'delete':
      case 'backspace':
        e.preventDefault()
        onDelete?.()
        break
      case '?':
        e.preventDefault()
        onShowHelp?.()
        break
    }
  }, [onGenerate, onSave, onResetView, onZoomIn, onZoomOut, onDeselect, onDelete, onShowHelp])

  useEffect(() => {
    if (!enabled) return

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown, enabled])
}
