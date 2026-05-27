import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ProjectCard } from '@/components/project-card'
import { mockProjects } from '@/lib/mock-data'
import { Plus, Building2, Ruler, DollarSign, TrendingUp } from 'lucide-react'


function calculateMetrics() {
  const totalProjects = mockProjects.length
  const totalArea = mockProjects.reduce((sum, p) => sum + p.totalArea, 0)
  const totalBudgetLow = mockProjects.reduce((sum, p) => sum + p.estimatedCostLow, 0)
  const totalBudgetHigh = mockProjects.reduce((sum, p) => sum + p.estimatedCostHigh, 0)
  const avgCostPerSqm = totalArea > 0 ? Math.round((totalBudgetLow + totalBudgetHigh) / 2 / totalArea) : 0

  return { totalProjects, totalArea, totalBudgetLow, totalBudgetHigh, avgCostPerSqm }
}

function formatCurrency(value: number) {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`
  }
  return `$${value}`
}

export default function DashboardPage() {
  const metrics = calculateMetrics()

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and track your building projects
          </p>
        </div>
        <Link href="/project/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card className="border-border">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Projects</p>
                <p className="text-2xl font-bold mt-1">{metrics.totalProjects}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Area</p>
                <p className="text-2xl font-bold mt-1">{metrics.totalArea.toLocaleString()} m²</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10">
                <Ruler className="h-5 w-5 text-chart-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Budget</p>
                <p className="text-2xl font-bold mt-1">
                  {formatCurrency(metrics.totalBudgetLow)} - {formatCurrency(metrics.totalBudgetHigh)}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-4/10">
                <DollarSign className="h-5 w-5 text-chart-4" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Avg Cost/m²</p>
                <p className="text-2xl font-bold mt-1">${metrics.avgCostPerSqm.toLocaleString()}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-5/10">
                <TrendingUp className="h-5 w-5 text-chart-5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Recent Projects</h2>
        <Link href="/dashboard/projects" className="text-sm text-primary hover:underline">
          View all
        </Link>
      </div>

      {/* Projects Grid */}
      {mockProjects.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <Building2 className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              No projects yet. Create your first building plan.
            </p>
            <Link href="/project/new">
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Project
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
