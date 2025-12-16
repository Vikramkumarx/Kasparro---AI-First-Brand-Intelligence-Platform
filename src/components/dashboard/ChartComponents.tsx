"use client";

import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    RadialBarChart, RadialBar, Legend
} from "recharts";

const theme = {
    primary: "#6366f1", // indigo-500
    success: "#22c55e", // green-500
    grid: "rgba(255,255,255,0.1)",
    text: "#94a3b8", // slate-400
    background: "#1e293b", // slate-800
};

export function TrendChart({ data, color = theme.primary, className }: { data: any[]; color?: string; className?: string }) {
    return (
        <div className={className || "h-[200px] w-full"}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id={`color-${color}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                    <XAxis dataKey="name" stroke={theme.text} fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                        contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1e293b", color: "#f8fafc" }}
                        itemStyle={{ color: "#f8fafc" }}
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={color}
                        fillOpacity={1}
                        fill={`url(#color-${color})`}
                        strokeWidth={2}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export function CoverageChart({ data, className }: { data: any[]; className?: string }) {
    return (
        <div className={className || "h-[200px] w-full"}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
                    <XAxis dataKey="name" stroke={theme.text} fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1e293b", color: "#f8fafc" }}
                    />
                    <Bar dataKey="value" fill={theme.success} radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export function AuditRadar({ data, className }: { data: any[]; className?: string }) {
    return (
        <div className={className || "h-[300px] w-full"}>
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke={theme.grid} />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: theme.text, fontSize: 10 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                        name="Score"
                        dataKey="A"
                        stroke={theme.primary}
                        fill={theme.primary}
                        fillOpacity={0.3}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1e293b", color: "#f8fafc" }}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
}

export function RadialScoreChart({ score, className }: { score: number; className?: string }) {
    const data = [
        { name: 'Score', value: score, fill: theme.success }
    ];

    return (
        <div className={className || "h-[200px] w-full"}>
            <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="100%" barSize={10} data={data} startAngle={90} endAngle={-270}>
                    <RadialBar
                        background
                        dataKey="value"
                        cornerRadius={10}
                    />
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-white text-xl font-bold">
                        {score}%
                    </text>
                </RadialBarChart>
            </ResponsiveContainer>
        </div>
    );
}

export function PlatformBarChart({ data, className }: { data: any[]; className?: string }) {
    // Expect data in format: { name: "GPT-4", value: 80, fill: "#color" }
    return (
        <div className={className || "h-[200px] w-full"}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={theme.grid} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={100} tick={{ fill: theme.text, fontSize: 11 }} interval={0} />
                    <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1e293b", color: "#f8fafc" }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
