"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
    { name: 'Mon', Us: 40, BrandX: 24, BrandY: 35 },
    { name: 'Tue', Us: 45, BrandX: 28, BrandY: 32 },
    { name: 'Wed', Us: 55, BrandX: 35, BrandY: 30 },
    { name: 'Thu', Us: 60, BrandX: 45, BrandY: 28 },
    { name: 'Fri', Us: 75, BrandX: 52, BrandY: 35 },
    { name: 'Sat', Us: 82, BrandX: 55, BrandY: 42 },
    { name: 'Sun', Us: 88, BrandX: 60, BrandY: 48 },
];

export function CompetitorWidget() {
    return (
        <Card className="glass-card h-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Competitor Watch (Share of Voice)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[200px] w-full mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1e293b", color: "#f8fafc" }}
                                itemStyle={{ color: "#f8fafc" }}
                            />
                            <Line type="monotone" dataKey="Us" stroke="#6366f1" strokeWidth={3} dot={false} />
                            <Line type="monotone" dataKey="BrandX" stroke="#ef4444" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                            <Line type="monotone" dataKey="BrandY" stroke="#22c55e" strokeWidth={2} dot={false} strokeDasharray="3 3" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-between mt-4 text-xs text-muted-foreground px-2">
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-500"></div> You</div>
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div> BrandX</div>
                    <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"></div> BrandY</div>
                </div>
            </CardContent>
        </Card>
    );
}
