"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Boxes, 
  Lightbulb, 
  Wrench, 
  Globe, 
  Smartphone, 
  Monitor,
  Shield,
  CreditCard,
  Bell,
  MessageSquare,
  BarChart3,
  Sparkles,
  Users,
  Plug,
  Clock,
  ArrowRight,
  ArrowLeft,
  Check
} from "lucide-react"

const TOTAL_STEPS = 5

type ProjectType = "full" | "mvp" | "update" | null
type Platform = "web" | "mobile" | "both" | null

interface Feature {
  id: string
  name: string
  icon: React.ReactNode
  baseCost: number
  timeWeeks: number
}

const features: Feature[] = [
  { id: "auth", name: "User Authentication", icon: <Shield className="h-5 w-5" />, baseCost: 2500, timeWeeks: 1.5 },
  { id: "payments", name: "Payment Integration", icon: <CreditCard className="h-5 w-5" />, baseCost: 3000, timeWeeks: 1.5 },
  { id: "notifications", name: "Push Notifications", icon: <Bell className="h-5 w-5" />, baseCost: 2500, timeWeeks: 1 },
  { id: "chat", name: "Real-time Chat", icon: <MessageSquare className="h-5 w-5" />, baseCost: 5000, timeWeeks: 2.5 },
  { id: "analytics", name: "Analytics Dashboard", icon: <BarChart3 className="h-5 w-5" />, baseCost: 4000, timeWeeks: 2 },
  { id: "ai", name: "AI Features", icon: <Sparkles className="h-5 w-5" />, baseCost: 8000, timeWeeks: 4 },
  { id: "admin", name: "Admin Panel", icon: <Users className="h-5 w-5" />, baseCost: 4000, timeWeeks: 2 },
  { id: "integrations", name: "Third-party APIs", icon: <Plug className="h-5 w-5" />, baseCost: 3500, timeWeeks: 2 },
]

const timelines = [
  { id: "relaxed", name: "Relaxed", description: "3-4 months", multiplier: 0.9 },
  { id: "standard", name: "Standard", description: "2-3 months", multiplier: 1 },
  { id: "fast", name: "Fast Track", description: "1-2 months", multiplier: 1.3 },
]

export function MVPCalculator() {
  const [currentStep, setCurrentStep] = useState(1)
  const [projectType, setProjectType] = useState<ProjectType>(null)
  const [platform, setPlatform] = useState<Platform>(null)
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [timeline, setTimeline] = useState<string | null>(null)

  const canProceed = () => {
    switch (currentStep) {
      case 1: return projectType !== null
      case 2: return platform !== null
      case 3: return selectedFeatures.length > 0
      case 4: return timeline !== null
      default: return true
    }
  }

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS && canProceed()) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures(prev =>
      prev.includes(featureId)
        ? prev.filter(id => id !== featureId)
        : [...prev, featureId]
    )
  }

  const calculateEstimate = () => {
    const platformMultiplier = platform === "both" ? 2.2 : platform === "mobile" ? 1.5 : 1
    const projectMultiplier = projectType === "full" ? 1.5 : projectType === "update" ? 0.7 : 1
    const timelineMultiplier = timelines.find(t => t.id === timeline)?.multiplier || 1

    const baseCost = selectedFeatures.reduce((sum, fId) => {
      const feature = features.find(f => f.id === fId)
      return sum + (feature?.baseCost || 0)
    }, 0)

    const baseTime = selectedFeatures.reduce((sum, fId) => {
      const feature = features.find(f => f.id === fId)
      return sum + (feature?.timeWeeks || 0)
    }, 0)

    const totalCost = Math.round(baseCost * platformMultiplier * projectMultiplier * timelineMultiplier)
    const totalWeeks = Math.round(baseTime * (platform === "both" ? 1.5 : 1) / timelineMultiplier)

    return {
      cost: totalCost,
      minCost: Math.round(totalCost * 0.85),
      maxCost: Math.round(totalCost * 1.2),
      weeks: totalWeeks,
      minWeeks: Math.max(4, Math.round(totalWeeks * 0.8)),
      maxWeeks: Math.round(totalWeeks * 1.3),
    }
  }

  const estimate = calculateEstimate()

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden">
        {/* Progress Bar */}
        <div className="px-8 pt-8 pb-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }}
              />
            </div>
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              Step {currentStep}/{TOTAL_STEPS}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pb-8">
          {/* Step 1: Project Type */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                What would you like to do?
              </h2>
              <p className="text-muted-foreground mb-8">
                Please choose one from the options below.
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <SelectionCard
                  selected={projectType === "full"}
                  onClick={() => setProjectType("full")}
                  icon={<Boxes className="h-8 w-8" />}
                  iconBg="bg-indigo-100 text-indigo-600"
                  label="Build Full Product"
                />
                <SelectionCard
                  selected={projectType === "mvp"}
                  onClick={() => setProjectType("mvp")}
                  icon={<Lightbulb className="h-8 w-8" />}
                  iconBg="bg-emerald-100 text-emerald-600"
                  label="Start with MVP"
                />
                <SelectionCard
                  selected={projectType === "update"}
                  onClick={() => setProjectType("update")}
                  icon={<Wrench className="h-8 w-8" />}
                  iconBg="bg-sky-100 text-sky-600"
                  label="Update Product"
                />
              </div>
            </div>
          )}

          {/* Step 2: Platform */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Which platform do you need?
              </h2>
              <p className="text-muted-foreground mb-8">
                Select your target platform.
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <SelectionCard
                  selected={platform === "web"}
                  onClick={() => setPlatform("web")}
                  icon={<Globe className="h-8 w-8" />}
                  iconBg="bg-blue-100 text-blue-600"
                  label="Web Application"
                />
                <SelectionCard
                  selected={platform === "mobile"}
                  onClick={() => setPlatform("mobile")}
                  icon={<Smartphone className="h-8 w-8" />}
                  iconBg="bg-purple-100 text-purple-600"
                  label="Mobile App"
                />
                <SelectionCard
                  selected={platform === "both"}
                  onClick={() => setPlatform("both")}
                  icon={<Monitor className="h-8 w-8" />}
                  iconBg="bg-teal-100 text-teal-600"
                  label="Web + Mobile"
                />
              </div>
            </div>
          )}

          {/* Step 3: Features */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                What features do you need?
              </h2>
              <p className="text-muted-foreground mb-8">
                Select all the features you want to include.
              </p>

              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                {features.map(feature => (
                  <FeatureCard
                    key={feature.id}
                    selected={selectedFeatures.includes(feature.id)}
                    onClick={() => toggleFeature(feature.id)}
                    icon={feature.icon}
                    label={feature.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Timeline */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                What is your preferred timeline?
              </h2>
              <p className="text-muted-foreground mb-8">
                Choose your development pace.
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                {timelines.map(t => (
                  <SelectionCard
                    key={t.id}
                    selected={timeline === t.id}
                    onClick={() => setTimeline(t.id)}
                    icon={<Clock className="h-8 w-8" />}
                    iconBg={t.id === "relaxed" ? "bg-green-100 text-green-600" : t.id === "standard" ? "bg-amber-100 text-amber-600" : "bg-red-100 text-red-600"}
                    label={t.name}
                    description={t.description}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Results */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Your Estimate is Ready
              </h2>
              <p className="text-muted-foreground mb-8">
                Based on your selections, here is your project estimate.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-muted/50 rounded-xl p-6">
                  <p className="text-sm text-muted-foreground mb-2">Estimated Cost</p>
                  <p className="text-4xl font-bold text-foreground mb-1">
                    ${estimate.cost.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Range: ${estimate.minCost.toLocaleString()} - ${estimate.maxCost.toLocaleString()}
                  </p>
                </div>
                <div className="bg-muted/50 rounded-xl p-6">
                  <p className="text-sm text-muted-foreground mb-2">Estimated Timeline</p>
                  <p className="text-4xl font-bold text-foreground mb-1">
                    {estimate.weeks} weeks
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Range: {estimate.minWeeks} - {estimate.maxWeeks} weeks
                  </p>
                </div>
              </div>

              <div className="bg-muted/30 rounded-xl p-6 space-y-3">
                <h3 className="font-medium text-foreground">Summary</h3>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Project Type</span>
                    <span className="font-medium capitalize">{projectType === "mvp" ? "MVP" : projectType?.replace("-", " ")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Platform</span>
                    <span className="font-medium capitalize">{platform === "both" ? "Web + Mobile" : platform}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Features</span>
                    <span className="font-medium">{selectedFeatures.length} selected</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Timeline</span>
                    <span className="font-medium capitalize">{timeline}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-primary text-sm font-medium cursor-pointer hover:underline">
              Consult Estimation Expert
            </span>
            <Badge className="bg-pink-100 text-pink-600 border-pink-200 hover:bg-pink-100 text-xs">
              {"It's Free"}
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            {currentStep > 1 && (
              <Button
                variant="ghost"
                onClick={prevStep}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            )}
            {currentStep < TOTAL_STEPS ? (
              <Button
                onClick={nextStep}
                disabled={!canProceed()}
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              >
                Next Step
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
              >
                Get Detailed Quote
                <Check className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Embed Code */}
      <div className="mt-6 p-4 bg-card rounded-xl border border-dashed border-border/50">
        <p className="text-sm font-medium text-foreground mb-2">Embed This Calculator</p>
        <code className="block text-xs bg-muted p-3 rounded-lg text-muted-foreground break-all select-all">
          {`<iframe src="YOUR_DOMAIN/embed" width="100%" height="600" frameborder="0" style="border-radius:16px;"></iframe>`}
        </code>
      </div>
    </div>
  )
}

interface SelectionCardProps {
  selected: boolean
  onClick: () => void
  icon: React.ReactNode
  iconBg: string
  label: string
  description?: string
}

function SelectionCard({ selected, onClick, icon, iconBg, label, description }: SelectionCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative p-6 rounded-xl transition-all duration-200 text-center
        bg-muted/50 hover:bg-muted/70
        ${selected 
          ? "border-2 border-dashed border-primary" 
          : "border-2 border-transparent"
        }
      `}
    >
      <div className={`w-16 h-16 mx-auto rounded-full ${iconBg} flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <p className="font-medium text-foreground">{label}</p>
      {description && (
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      )}
    </button>
  )
}

interface FeatureCardProps {
  selected: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}

function FeatureCard({ selected, onClick, icon, label }: FeatureCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative p-4 rounded-xl transition-all duration-200 text-center
        bg-muted/50 hover:bg-muted/70
        ${selected 
          ? "border-2 border-dashed border-primary bg-primary/5" 
          : "border-2 border-transparent"
        }
      `}
    >
      <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-3 ${selected ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
        {icon}
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
      {selected && (
        <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
          <Check className="h-3 w-3 text-primary-foreground" />
        </div>
      )}
    </button>
  )
}
