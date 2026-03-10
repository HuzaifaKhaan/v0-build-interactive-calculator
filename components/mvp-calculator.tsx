"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Clock, DollarSign, Sparkles } from "lucide-react"

interface Feature {
  id: string
  name: string
  description: string
  baseCost: number
  timeWeeks: number
  category: "core" | "advanced" | "premium"
}

const features: Feature[] = [
  { id: "auth", name: "User Authentication", description: "Login, signup, password recovery", baseCost: 2500, timeWeeks: 1.5, category: "core" },
  { id: "dashboard", name: "Admin Dashboard", description: "Analytics and management panel", baseCost: 4000, timeWeeks: 2, category: "core" },
  { id: "database", name: "Database Integration", description: "Data storage and management", baseCost: 2000, timeWeeks: 1, category: "core" },
  { id: "api", name: "REST API", description: "Backend API endpoints", baseCost: 3500, timeWeeks: 2, category: "core" },
  { id: "payments", name: "Payment Integration", description: "Stripe/PayPal integration", baseCost: 3000, timeWeeks: 1.5, category: "advanced" },
  { id: "notifications", name: "Push Notifications", description: "Real-time user notifications", baseCost: 2500, timeWeeks: 1, category: "advanced" },
  { id: "chat", name: "Real-time Chat", description: "Live messaging system", baseCost: 5000, timeWeeks: 2.5, category: "advanced" },
  { id: "analytics", name: "Advanced Analytics", description: "User behavior tracking", baseCost: 3500, timeWeeks: 1.5, category: "advanced" },
  { id: "ai", name: "AI/ML Features", description: "Machine learning integration", baseCost: 8000, timeWeeks: 4, category: "premium" },
  { id: "mobile", name: "Mobile App", description: "iOS and Android apps", baseCost: 15000, timeWeeks: 6, category: "premium" },
  { id: "integrations", name: "Third-party Integrations", description: "CRM, email marketing, etc.", baseCost: 4000, timeWeeks: 2, category: "premium" },
]

const platformOptions = [
  { id: "web", name: "Web Application", multiplier: 1 },
  { id: "mobile", name: "Mobile App", multiplier: 1.5 },
  { id: "both", name: "Web + Mobile", multiplier: 2.2 },
]

const complexityLevels = [
  { level: 1, name: "Simple", description: "Basic features, minimal customization", multiplier: 0.8 },
  { level: 2, name: "Standard", description: "Standard features with some customization", multiplier: 1 },
  { level: 3, name: "Complex", description: "Advanced features, high customization", multiplier: 1.4 },
  { level: 4, name: "Enterprise", description: "Full-scale, highly customized solution", multiplier: 2 },
]

export function MVPCalculator() {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["auth", "dashboard", "database"])
  const [platform, setPlatform] = useState("web")
  const [complexity, setComplexity] = useState(2)
  const [teamSize, setTeamSize] = useState([2])

  const calculations = useMemo(() => {
    const platformMultiplier = platformOptions.find(p => p.id === platform)?.multiplier || 1
    const complexityMultiplier = complexityLevels.find(c => c.level === complexity)?.multiplier || 1
    const teamMultiplier = teamSize[0] > 1 ? 0.85 + (teamSize[0] * 0.05) : 1

    const selectedFeatureData = features.filter(f => selectedFeatures.includes(f.id))
    
    const baseCost = selectedFeatureData.reduce((sum, f) => sum + f.baseCost, 0)
    const baseTime = selectedFeatureData.reduce((sum, f) => sum + f.timeWeeks, 0)

    const totalCost = Math.round(baseCost * platformMultiplier * complexityMultiplier)
    const totalTime = Math.round((baseTime / teamSize[0]) * complexityMultiplier * 10) / 10

    return {
      totalCost,
      totalTime,
      minCost: Math.round(totalCost * 0.85),
      maxCost: Math.round(totalCost * 1.25),
      minTime: Math.round(totalTime * 0.8 * 10) / 10,
      maxTime: Math.round(totalTime * 1.3 * 10) / 10,
      featuresCount: selectedFeatures.length,
    }
  }, [selectedFeatures, platform, complexity, teamSize])

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures(prev =>
      prev.includes(featureId)
        ? prev.filter(id => id !== featureId)
        : [...prev, featureId]
    )
  }

  const getCategoryColor = (category: Feature["category"]) => {
    switch (category) {
      case "core": return "bg-primary/10 text-primary border-primary/20"
      case "advanced": return "bg-amber-500/10 text-amber-600 border-amber-500/20"
      case "premium": return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="text-center mb-8 md:mb-12">
        <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/15">
          MVP CALCULATOR
        </Badge>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
          Estimate Your Project Cost
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
          Get an instant estimate for your MVP development. Select features, choose your platform, and see real-time pricing.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Features Selection */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Select Features
              </CardTitle>
              <CardDescription>
                Choose the features you need for your MVP
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {(["core", "advanced", "premium"] as const).map(category => (
                  <div key={category}>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                      {category === "core" ? "Core Features" : category === "advanced" ? "Advanced Features" : "Premium Features"}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {features.filter(f => f.category === category).map(feature => (
                        <div
                          key={feature.id}
                          onClick={() => toggleFeature(feature.id)}
                          className={`
                            relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
                            ${selectedFeatures.includes(feature.id)
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/40 hover:bg-muted/50"
                            }
                          `}
                        >
                          <div className="flex items-start gap-3">
                            <Checkbox
                              checked={selectedFeatures.includes(feature.id)}
                              onCheckedChange={() => toggleFeature(feature.id)}
                              className="mt-0.5"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-foreground">{feature.name}</span>
                                <Badge variant="outline" className={`text-xs ${getCategoryColor(feature.category)}`}>
                                  ${feature.baseCost.toLocaleString()}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                          </div>
                          {selectedFeatures.includes(feature.id) && (
                            <CheckCircle2 className="absolute top-3 right-3 h-5 w-5 text-primary" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Configuration */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle>Configuration</CardTitle>
              <CardDescription>
                Customize your project settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Platform Selection */}
              <div>
                <Label className="text-sm font-medium mb-3 block">Platform</Label>
                <div className="grid grid-cols-3 gap-3">
                  {platformOptions.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setPlatform(opt.id)}
                      className={`
                        p-4 rounded-xl border-2 text-center transition-all duration-200
                        ${platform === opt.id
                          ? "border-primary bg-primary/5 text-foreground"
                          : "border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
                        }
                      `}
                    >
                      <span className="font-medium text-sm">{opt.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Complexity Level */}
              <div>
                <Label className="text-sm font-medium mb-3 block">
                  Complexity Level: <span className="text-primary">{complexityLevels[complexity - 1].name}</span>
                </Label>
                <div className="px-2">
                  <Slider
                    value={[complexity]}
                    onValueChange={(v) => setComplexity(v[0])}
                    min={1}
                    max={4}
                    step={1}
                    className="mb-2"
                  />
                  <p className="text-sm text-muted-foreground">{complexityLevels[complexity - 1].description}</p>
                </div>
              </div>

              {/* Team Size */}
              <div>
                <Label className="text-sm font-medium mb-3 block">
                  Team Size: <span className="text-primary">{teamSize[0]} developer{teamSize[0] > 1 ? "s" : ""}</span>
                </Label>
                <div className="px-2">
                  <Slider
                    value={teamSize}
                    onValueChange={setTeamSize}
                    min={1}
                    max={5}
                    step={1}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 space-y-6">
            <Card className="border-border/50 shadow-sm bg-foreground text-background">
              <CardHeader>
                <CardTitle className="text-background">Estimated Cost</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-baseline gap-1">
                    <DollarSign className="h-8 w-8 text-primary" />
                    <span className="text-4xl md:text-5xl font-bold">{calculations.totalCost.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-muted mt-2">
                    Range: ${calculations.minCost.toLocaleString()} - ${calculations.maxCost.toLocaleString()}
                  </p>
                </div>

                <Separator className="bg-muted/20" />

                <div>
                  <div className="flex items-baseline gap-2">
                    <Clock className="h-6 w-6 text-primary" />
                    <span className="text-3xl font-bold">{calculations.totalTime}</span>
                    <span className="text-lg">weeks</span>
                  </div>
                  <p className="text-sm text-muted mt-2">
                    Range: {calculations.minTime} - {calculations.maxTime} weeks
                  </p>
                </div>

                <Separator className="bg-muted/20" />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Features Selected</span>
                    <span className="font-medium">{calculations.featuresCount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Platform</span>
                    <span className="font-medium">{platformOptions.find(p => p.id === platform)?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Complexity</span>
                    <span className="font-medium">{complexityLevels[complexity - 1].name}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm">
              <CardContent className="pt-6">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6">
                  Get Detailed Quote
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-3">
                  Free consultation with our team
                </p>
              </CardContent>
            </Card>

            {/* Embed Info */}
            <Card className="border-border/50 shadow-sm border-dashed">
              <CardContent className="pt-6">
                <p className="text-sm font-medium mb-2">Embed This Calculator</p>
                <p className="text-xs text-muted-foreground mb-2">Copy this code to embed on your website:</p>
                <code className="block text-xs bg-muted p-3 rounded-lg text-muted-foreground break-all select-all">
                  {`<iframe src="YOUR_DOMAIN/embed" width="100%" height="900" frameborder="0" style="border-radius:12px;"></iframe>`}
                </code>
                <p className="text-xs text-muted-foreground mt-2">
                  Replace YOUR_DOMAIN with your deployed URL
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
