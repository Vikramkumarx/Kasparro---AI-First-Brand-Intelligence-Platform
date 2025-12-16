export interface Brand {
    id: string;
    name: string;
    logo: string; // URL or placeholder
    snippet: string;
}

export interface Metric {
    label: string;
    value: number | string;
    trend?: {
        value: number;
        direction: 'up' | 'down' | 'neutral';
    };
    description?: string;
}

export interface Insight {
    id: string;
    type: 'success' | 'warning' | 'error' | 'info';
    title: string;
    description: string;
}

export interface AuditModule {
    id: string;
    name: string;
    description: string;
    icon: string; // Lucide icon name
    score: number;
    status: 'healthy' | 'warning' | 'critical';
    metrics: Metric[];
    insights: Insight[];
    recommendations: string[];
}

export interface AuditResult {
    brandId: string;
    timestamp: string;
    overallScore: number;
    modules: AuditModule[];
}

export interface DashboardStats {
    visibilityScore: number;
    trustScore: number;
    keywordCoverage: number;
    lastAudit: string;
}
