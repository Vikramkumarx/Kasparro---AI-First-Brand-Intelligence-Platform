"use client"

import { useState } from "react"
import { MOCK_AUDIT_MODULES } from "@/data/mock"
import { Badge } from "@/components/ui/Badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"
import { AuditRadar } from "@/components/dashboard/ChartComponents"
import { cn } from "@/lib/utils"
import {
  ShieldCheck,
  Activity,
  Swords,
  Network,
  Code,
  FileText,
  MousePointerClick,
  AlertTriangle,
  CheckCircle2,
  Info,
  ArrowRight
} from "lucide-react"

// Map icon names to components
const iconMap: Record<string, any> = {
  "Quote": ShieldCheck,
  "Activity": Activity,
  "Swords": Swords,
  "Network": Network,
  "Code": Code,
  "FileText": FileText,
  "MousePointerClick": MousePointerClick
}

function sizeIcon(props: any) {
  return <div className="h-4 w-4 bg-muted animate-pulse rounded" />
}

export default function AuditPage() {
  const [selectedModuleId, setSelectedModuleId] = useState(MOCK_AUDIT_MODULES[0].id)
  const selectedModule = MOCK_AUDIT_MODULES.find(m => m.id === selectedModuleId) || MOCK_AUDIT_MODULES[0]
  const SelectedIcon = iconMap[selectedModule.icon] || sizeIcon

  // Transform module scores for Radar Chart
  const radarData = MOCK_AUDIT_MODULES.map(m => ({
    subject: m.name,
    A: m.score,
    fullMark: 100,
  }));

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Radar Chart Summary Section */}
      <div className="grid md:grid-cols-3 gap-6 pt-2">
        <Card className="glass-card md:col-span-1 flex items-center justify-center h-[280px]">
          <div className="w-full h-[250px] -ml-6">
            <AuditRadar data={radarData} />
          </div>
        </Card>
        <Card className="glass-card md:col-span-2 p-6 flex flex-col justify-center gap-4 h-[280px]">
          <h3 className="text-xl font-semibold">Audit Overview</h3>
          <p className="text-muted-foreground">
            Your brand shows strong performance in <span className="text-green-500">Technical SEO</span> and <span className="text-green-500">Citation Integrity</span>, but lags in <span className="text-orange-500">Competitor Gap</span>.
            Focus on increasing entity presence in competitor-dominated clusters.
          </p>
          <div className="flex gap-8 mt-2">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Avg Score</span>
              <span className="text-3xl font-bold">78/100</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Modules Passed</span>
              <span className="text-3xl font-bold text-green-500">5/7</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex flex-1 overflow-hidden flex-col md:flex-row gap-6">
        {/* Left Sidebar: Module List */}
        <div className="w-full md:w-80 flex-shrink-0 overflow-y-auto rounded-xl border bg-card">
          <div className="p-4 border-b bg-muted/40 sticky top-0 md:static z-10">
            <h2 className="font-semibold">Audit Modules</h2>
            <p className="text-xs text-muted-foreground">Select a module to view details</p>
          </div>
          <div className="p-2 space-y-1">
            {MOCK_AUDIT_MODULES.map((module) => {
              const Icon = iconMap[module.icon] || sizeIcon
              return (
                <button
                  key={module.id}
                  onClick={() => setSelectedModuleId(module.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-lg p-3 text-left text-sm transition-colors hover:bg-accent",
                    selectedModuleId === module.id ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                  )}
                >
                  <div className={cn(
                    "mt-0.5 rounded-md p-1.5",
                    selectedModuleId === module.id ? "bg-background shadow-sm" : "bg-muted"
                  )}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between font-medium">
                      <span>{module.name}</span>
                      <span className={cn(
                        "text-xs font-bold",
                        module.score >= 80 ? "text-green-500" : module.score >= 50 ? "text-yellow-500" : "text-red-500"
                      )}>
                        {module.score}
                      </span>
                    </div>
                    <p className="line-clamp-1 text-xs opacity-70 mt-1">{module.description}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Panel: Details */}
        <div className="flex-1 overflow-y-auto rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <SelectedIcon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{selectedModule.name}</h1>
                <p className="text-muted-foreground">{selectedModule.description}</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="text-4xl font-bold text-primary">{selectedModule.score}</div>
              <div className="text-sm text-muted-foreground">Module Score</div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {selectedModule.metrics.map((metric, idx) => (
              <div key={idx} className="p-4 rounded-lg border bg-muted/20">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{metric.label}</p>
                <p className="text-2xl font-semibold mt-1">{metric.value}</p>
                {metric.trend && (
                  <div className={cn(
                    "flex items-center text-xs mt-2 font-medium",
                    metric.trend.direction === 'up' ? "text-green-500" : "text-red-500"
                  )}>
                    {metric.trend.direction === 'up' ? "+" : "-"}{metric.trend.value}%
                    <span className="ml-1 text-muted-foreground font-normal">vs last week</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Insights & Recommendations */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                Key Insights
              </h3>
              {selectedModule.insights.length > 0 ? (
                <div className="space-y-3">
                  {selectedModule.insights.map((insight) => (
                    <div key={insight.id} className={cn(
                      "p-3 rounded-lg border text-sm",
                      insight.type === 'success' ? "bg-green-500/10 border-green-500/20" :
                        insight.type === 'error' ? "bg-red-500/10 border-red-500/20" :
                          insight.type === 'warning' ? "bg-yellow-500/10 border-yellow-500/20" :
                            "bg-blue-500/10 border-blue-500/20"
                    )}>
                      <div className="flex items-start gap-2">
                        {insight.type === 'success' && <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5" />}
                        {insight.type === 'error' && <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />}
                        {insight.type === 'warning' && <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />}
                        {insight.type === 'info' && <Info className="h-4 w-4 text-blue-600 mt-0.5" />}
                        <div>
                          <p className="font-medium text-foreground">{insight.title}</p>
                          <p className="opacity-90">{insight.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-muted-foreground italic">No specific insights for this period.</div>
              )}
            </div>

            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <ArrowRight className="h-4 w-4 text-primary" />
                Recommendations
              </h3>
              {selectedModule.recommendations.length > 0 ? (
                <div className="space-y-3">
                  {selectedModule.recommendations.map((rec, idx) => (
                    <div key={idx} className="flex gap-3 text-sm p-3 bg-secondary/50 rounded-lg">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground font-bold">
                        {idx + 1}
                      </span>
                      <p>{rec}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-muted-foreground italic">All good! No recommendations.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
