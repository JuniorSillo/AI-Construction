import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/lib/mock-data'
import { Building2, Home, Briefcase, Building, Store, ArrowUpRight, Clock } from 'lucide-react'

interface ProjectCardProps {
  project: Project
}

const typeIcons: Record<string, React.ElementType> = {
  House: Home,
  Office: Briefcase,
  Apartment: Building,
  Commercial: Store,
}

const typeColors: Record<string, string> = {
  House: 'bg-blue-500/10 text-blue-600',
  Office: 'bg-amber-500/10 text-amber-600',
  Apartment: 'bg-purple-500/10 text-purple-600',
  Commercial: 'bg-emerald-500/10 text-emerald-600',
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
    notation: 'compact',
  }).format(value)
}

export function ProjectCard({ project }: ProjectCardProps) {
  const Icon = typeIcons[project.type] || Building2
  const colorClass = typeColors[project.type] || 'bg-muted text-muted-foreground'

  return (
    <Link href={`/project/${project.id}`}>
      <Card className="group border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer h-full">
        <CardContent className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${colorClass}`}>
              <Icon className="h-4 w-4" />
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Title & Type */}
          <div className="mb-3">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {project.name}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
              {project.description}
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-3">
            <div>
              <p className="text-lg font-semibold">{project.totalArea} m²</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Area</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-lg font-semibold">{project.rooms.length}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Rooms</p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <Clock className="h-3 w-3" />
              {project.lastUpdated}
            </div>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              {formatCurrency(project.estimatedCostLow)} - {formatCurrency(project.estimatedCostHigh)}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
