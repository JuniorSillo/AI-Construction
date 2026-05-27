'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useUnits } from '@/components/unit-provider'
import { UnitSystem } from '@/lib/units'
import { Ruler, Globe } from 'lucide-react'

export default function SettingsPage() {
  const { unitSystem, setUnitSystem } = useUnits()

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Units Section - Most important for international users */}
        <Card className="border-border border-primary/20 bg-primary/5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Ruler className="h-4 w-4 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">Measurement Units</CardTitle>
                <CardDescription>
                  Choose your preferred unit system for dimensions and areas
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={unitSystem}
              onValueChange={(value) => setUnitSystem(value as UnitSystem)}
              className="grid gap-3"
            >
              <div className="flex items-center space-x-3 rounded-lg border border-border bg-card p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="metric" id="metric" />
                <Label htmlFor="metric" className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Metric System</p>
                      <p className="text-sm text-muted-foreground">
                        Meters (m), square meters (m²)
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Globe className="h-3.5 w-3.5" />
                      <span>International</span>
                    </div>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-3 rounded-lg border border-border bg-card p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="imperial" id="imperial" />
                <Label htmlFor="imperial" className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Imperial System</p>
                      <p className="text-sm text-muted-foreground">
                        Feet (ft), square feet (ft²)
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span>US, UK</span>
                    </div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
            <p className="mt-3 text-xs text-muted-foreground">
              Your preference is saved automatically and applies across all projects.
            </p>
          </CardContent>
        </Card>

        <Separator />

        {/* Profile Section */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">Profile</CardTitle>
            <CardDescription>
              Update your personal information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First name</Label>
                <Input id="firstName" placeholder="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last name</Label>
                <Input id="lastName" placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" placeholder="Architecture Firm LLC" />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        <Separator />

        {/* Regional Settings */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">Regional Settings</CardTitle>
            <CardDescription>
              Currency and localization options
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Default Currency</Label>
              <Input id="currency" defaultValue="USD" placeholder="USD" />
              <p className="text-xs text-muted-foreground">
                Used for cost estimates and reports
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="region">Region</Label>
              <Input id="region" placeholder="United States" />
              <p className="text-xs text-muted-foreground">
                Affects material pricing and building codes
              </p>
            </div>
            <Button>Update Regional Settings</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
