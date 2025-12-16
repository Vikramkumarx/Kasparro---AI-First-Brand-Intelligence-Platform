"use client";

import { BrandSelector } from "@/components/dashboard/BrandSelector";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { CompetitorWidget } from "@/components/dashboard/CompetitorWidget";
import { TrendChart, CoverageChart, RadialScoreChart, PlatformBarChart } from "@/components/dashboard/ChartComponents";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { MOCK_DASHBOARD_STATS } from "@/data/mock";
import { ArrowUpRight, CheckCircle2, Eye, Shield, Key, Download, Share2 } from "lucide-react";

import { useState } from "react";

export default function DashboardPage() {
  const [currentBrandId, setCurrentBrandId] = useState("1");

  // Quick simulation: slightly randomize stats based on brand ID to show "working" state
  const getStatsForBrand = (id: string) => {
    const base = MOCK_DASHBOARD_STATS;
    if (id === '2') { // TechFlow
      return { ...base, visibilityScore: 62, trustScore: 70, keywordCoverage: 310 };
    }
    if (id === '3') { // GlobalLogistics
      return { ...base, visibilityScore: 88, trustScore: 92, keywordCoverage: 550 };
    }
    return base; // Acme (Default)
  };

  const stats = getStatsForBrand(currentBrandId);
  const now = new Date();
  const lastAuditDate = `Today at ${now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;

  const trendData = currentBrandId === '2' ? [
    { name: 'Week 1', value: 20 }, { name: 'Week 2', value: 45 }, { name: 'Week 3', value: 30 }, { name: 'Week 4', value: 62 }
  ] : currentBrandId === '3' ? [
    { name: 'Week 1', value: 60 }, { name: 'Week 2', value: 75 }, { name: 'Week 3', value: 80 }, { name: 'Week 4', value: 88 }
  ] : [
    { name: 'Week 1', value: 40 }, { name: 'Week 2', value: 30 }, { name: 'Week 3', value: 55 }, { name: 'Week 4', value: 78 }
  ];



  const coverageData = [
    { name: 'Brands', value: 120 },
    { name: 'Generic', value: 420 },
    { name: 'Comp.', value: 80 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Brand Snapshot</h2>
          <p className="text-muted-foreground">
            Real-time intelligence from the AI Search ecosystem.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
              <Share2 className="h-4 w-4" /> Share
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
          <div className="text-sm text-muted-foreground hidden lg:block">
            <span className="mr-2">Last Audit:</span>
            <Badge variant="outline">{lastAuditDate}</Badge>
          </div>
          <BrandSelector currentBrandId={currentBrandId} onBrandChange={setCurrentBrandId} />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Visibility Score</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.visibilityScore}/100</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
            <TrendChart data={trendData} color="#6366f1" className="h-[80px] w-full mt-4" />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trust / EEAT Score</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.trustScore}/100</div>
            <p className="text-xs text-muted-foreground">
              +5% from last month
            </p>
            <div className="flex justify-center -mt-4">
              <RadialScoreChart score={stats.trustScore} className="h-[120px] w-[120px]" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Keyword Coverage</CardTitle>
            <Key className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.keywordCoverage}</div>
            <p className="text-xs text-muted-foreground">
              Total Keywords Tracked
            </p>
            <CoverageChart data={coverageData} className="h-[80px] w-full mt-4" />
          </CardContent>
        </Card>
      </div>

      {/* Snapshot Details */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Platform Coverage</CardTitle>
            <CardDescription>Where your brand is being cited in AI responses.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] w-full">
              <PlatformBarChart data={[
                { name: "ChatGPT", value: 85, fill: "#22c55e" },
                { name: "Perplexity", value: 65, fill: "#eab308" },
                { name: "Gemini", value: 30, fill: "#ef4444" },
                { name: "Claude", value: 10, fill: "#cbd5e1" },
              ]} className="h-full w-full" />
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 glass-card">
          <CardHeader>
            <CardTitle>Action Items</CardTitle>
            <CardDescription>Critcal issues affecting your score.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                "Fix broken schema on product pages",
                "Update 'About Us' to include Entity details",
                "Disavow toxic backlinks from spam domains"
              ].map((action, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg border border-white/5 bg-background/50 hover:bg-accent/50 transition-colors">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-sm">{action}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Competitor Widget - New Row */}
        <div className="col-span-full md:col-span-4 lg:col-span-3">
          <CompetitorWidget />
        </div>

        <ActivityFeed />
      </div>
    </div>
  );
}
