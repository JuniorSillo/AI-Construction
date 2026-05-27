import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navbar } from '@/components/navbar'
import { 
  Building2, Calculator, FolderKanban, Sparkles, ArrowRight, 
  Check, Zap, Shield, Users, Star, Play
} from 'lucide-react'

const features = [
  {
    icon: Building2,
    title: 'AI Floor Plan Generation',
    description: 'Transform text descriptions into structured floor plans with intelligent room placement and sizing.',
  },
  {
    icon: Calculator,
    title: 'Instant Cost Estimation',
    description: 'Get accurate cost ranges and material breakdowns based on current market rates and specifications.',
  },
  {
    icon: FolderKanban,
    title: 'Project Management',
    description: 'Organize multiple projects, track revisions, and collaborate with stakeholders seamlessly.',
  },
  {
    icon: Zap,
    title: 'Real-time Editing',
    description: 'Drag, resize, and reposition rooms directly on the canvas with instant updates.',
  },
  {
    icon: Shield,
    title: 'Export & Share',
    description: 'Generate professional PDF reports and share plans with clients and contractors.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Invite team members, add comments, and maintain version history of all changes.',
  },
]

const testimonials = [
  {
    quote: "SilloCore AI has cut our initial planning time by 70%. We can now show clients multiple layout options in the first meeting.",
    author: "Sarah Chen",
    role: "Principal Architect",
    company: "Chen & Associates",
  },
  {
    quote: "The cost estimation feature alone is worth it. Our quotes are now more accurate and we can adjust budgets in real-time.",
    author: "Michael Rodriguez",
    role: "Construction Manager",
    company: "BuildRight Corp",
  },
  {
    quote: "Finally, a tool that speaks my language. I describe what I want, and it just works. No more wrestling with complex CAD software.",
    author: "Emma Thompson",
    role: "Interior Designer",
    company: "Studio Emma",
  },
]

const stats = [
  { value: '12,000+', label: 'Plans Generated' },
  { value: '2,400+', label: 'Active Users' },
  { value: '98%', label: 'Accuracy Rate' },
  { value: '< 5s', label: 'Generation Time' },
]

const trustedBy = ['Arup', 'AECOM', 'Gensler', 'HOK', 'Perkins&Will']

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border">
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] to-transparent" />
          
          <div className="container relative mx-auto px-4 py-20 md:py-28 lg:py-32">
            <div className="mx-auto max-w-4xl text-center">
              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">AI-Powered Building Planning</span>
                <Badge variant="secondary" className="ml-1 text-[10px]">Beta</Badge>
              </div>

              {/* Headline */}
              <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Turn building ideas into
                <span className="relative mx-2 whitespace-nowrap">
                  <span className="relative z-10 text-primary">structured plans</span>
                  <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 12" fill="none">
                    <path d="M2 8.5C50 3 150 3 298 8.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-primary/30" />
                  </svg>
                </span>
                in seconds
              </h1>

              <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
                SilloCore AI helps architects and engineers transform simple descriptions into detailed floor plans, cost estimates, and material breakdowns.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/project/new">
                  <Button size="lg" className="gap-2 h-12 px-6 text-base">
                    Start Building Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="gap-2 h-12 px-6 text-base">
                  <Play className="h-4 w-4" />
                  Watch Demo
                </Button>
              </div>

              {/* Social proof */}
              <div className="mt-12 flex flex-col items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-muted" />
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span>Loved by 2,400+ architects and engineers</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Preview Section */}
        <section className="border-b border-border bg-muted/30 py-16">
          <div className="container mx-auto px-4">
            <div className="relative mx-auto max-w-5xl">
              {/* Browser chrome mockup */}
              <div className="rounded-xl border border-border bg-card shadow-2xl overflow-hidden">
                <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-amber-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="rounded-md bg-background border border-border px-4 py-1 text-xs text-muted-foreground">
                      app.sillocore.ai/project/new
                    </div>
                  </div>
                </div>
                {/* App preview */}
                <div className="aspect-[16/9] bg-background p-4 flex gap-4">
                  {/* Left panel mock */}
                  <div className="w-64 rounded-lg border border-border bg-card p-3 flex flex-col gap-3">
                    <div className="h-4 w-24 rounded bg-muted" />
                    <div className="flex-1 rounded border-2 border-dashed border-border" />
                    <div className="h-9 rounded bg-primary" />
                  </div>
                  {/* Center panel mock */}
                  <div className="flex-1 rounded-lg border border-border bg-muted/20 p-4">
                    <div className="h-full rounded bg-[repeating-linear-gradient(0deg,transparent,transparent_19px,#e5e5e5_19px,#e5e5e5_20px),repeating-linear-gradient(90deg,transparent,transparent_19px,#e5e5e5_19px,#e5e5e5_20px)] relative">
                      {/* Mock rooms */}
                      <div className="absolute left-8 top-8 h-24 w-32 rounded border-2 border-foreground/20 bg-blue-100/80" />
                      <div className="absolute left-44 top-8 h-20 w-20 rounded border-2 border-foreground/20 bg-amber-100/80" />
                      <div className="absolute left-8 top-36 h-20 w-24 rounded border-2 border-foreground/20 bg-purple-100/80" />
                      <div className="absolute left-36 top-36 h-16 w-16 rounded border-2 border-foreground/20 bg-cyan-100/80" />
                    </div>
                  </div>
                  {/* Right panel mock */}
                  <div className="w-56 rounded-lg border border-border bg-card p-3 flex flex-col gap-2">
                    <div className="h-16 rounded bg-primary/5 border border-primary/10" />
                    <div className="h-12 rounded bg-muted" />
                    <div className="h-12 rounded bg-muted" />
                    <div className="flex-1 rounded bg-muted" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By */}
        <section className="border-b border-border py-12">
          <div className="container mx-auto px-4">
            <p className="mb-8 text-center text-sm text-muted-foreground">
              Trusted by teams at leading architecture firms
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              {trustedBy.map((company) => (
                <span key={company} className="text-lg font-semibold text-muted-foreground/50">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-b border-border py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-foreground md:text-4xl">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <Badge variant="secondary" className="mb-4">Features</Badge>
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                Everything you need to plan buildings
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Professional tools designed for architects, engineers, and construction managers who value speed and accuracy.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="border-border bg-card hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="mb-2 font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="border-y border-border bg-muted/30 py-20">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight">
                Loved by professionals
              </h2>
              <p className="text-muted-foreground">
                See what architects and engineers are saying about SilloCore AI
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.author} className="border-border bg-card">
                  <CardContent className="pt-6">
                    <div className="mb-4 flex">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="mb-4 text-sm text-foreground leading-relaxed">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-border">
                      <div className="h-10 w-10 rounded-full bg-muted" />
                      <div>
                        <p className="text-sm font-medium">{testimonial.author}</p>
                        <p className="text-xs text-muted-foreground">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center md:p-12">
              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                Ready to streamline your planning?
              </h2>
              <p className="mb-8 text-muted-foreground">
                Join thousands of architects and engineers who are already using SilloCore AI to plan smarter and faster.
              </p>
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link href="/project/new">
                  <Button size="lg" className="gap-2 h-12 px-8">
                    Start Free Trial
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="outline" size="lg" className="h-12 px-8">
                    View Dashboard
                  </Button>
                </Link>
              </div>
              <p className="mt-6 text-xs text-muted-foreground">
                <Check className="mr-1 inline h-3 w-3" />
                No credit card required
                <span className="mx-2">·</span>
                <Check className="mr-1 inline h-3 w-3" />
                14-day free trial
                <span className="mx-2">·</span>
                <Check className="mr-1 inline h-3 w-3" />
                Cancel anytime
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Building2 className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">SilloCore AI</span>
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">Features</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Pricing</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Documentation</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Blog</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Support</Link>
            </nav>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} SilloCore. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
