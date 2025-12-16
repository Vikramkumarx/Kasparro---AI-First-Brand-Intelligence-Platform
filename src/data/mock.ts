import { AuditModule, Brand, DashboardStats } from "../types";

export const MOCK_BRANDS: Brand[] = [
    { id: '1', name: 'Acme Corp', logo: 'AC', snippet: 'Leading provider of coyote catching tools.' },
    { id: '2', name: 'TechFlow', logo: 'TF', snippet: 'AI-driven workflow automation.' },
    { id: '3', name: 'GlobalLogistics', logo: 'GL', snippet: 'Worldwide shipping solutions.' },
];

export const MOCK_DASHBOARD_STATS: DashboardStats = {
    visibilityScore: 78,
    trustScore: 85,
    keywordCoverage: 420, // 420 keywords
    lastAudit: '2023-10-27T10:00:00Z',
};

export const MOCK_AUDIT_MODULES: AuditModule[] = [
    {
        id: 'citations',
        name: 'Citation Integrity',
        description: 'Analysis of brand mentions across authoritative sources.',
        icon: 'Quote',
        score: 92,
        status: 'healthy',
        metrics: [
            { label: 'Total Citations', value: 1250, trend: { value: 5, direction: 'up' } },
            { label: 'Authority Score', value: 88 }
        ],
        insights: [
            { id: 'c1', type: 'success', title: 'High Authority Mentions', description: 'Forbes and TechCrunch recently cited your AI ethics page.' }
        ],
        recommendations: ['Continue monitoring niche industry blogs.']
    },
    {
        id: 'sentiment',
        name: 'Sentiment Analysis',
        description: 'AI-driven sentiment scoring of brand discussions.',
        icon: 'Activity', // Changed from Heart to Activity as Heart might not be generic enough
        score: 65,
        status: 'warning',
        metrics: [
            { label: 'Positive Sentiment', value: '60%' },
            { label: 'Negative Sentiment', value: '15%', trend: { value: 2, direction: 'up' } }
        ],
        insights: [
            { id: 's1', type: 'warning', title: 'Mixed Reviews on Support', description: 'Recent threads on Reddit discuss slow support response times.' }
        ],
        recommendations: ['Address support latency issues publicly.', ' Engage with users on Reddit threads.']
    },
    {
        id: 'competitors',
        name: 'Competitor Gap',
        description: 'Benchmarking against top AI search competitors.',
        icon: 'Swords',
        score: 45,
        status: 'critical',
        metrics: [
            { label: 'Keyword Gap', value: 540 }
        ],
        insights: [
            { id: 'cp1', type: 'error', title: 'Losing Ground on "Enterprise AI"', description: 'Competitor X is dominating this topic cluster.' }
        ],
        recommendations: ['Publish whitepaper on Enterprise AI security.', 'Update landing page metadata.']
    },
    {
        id: 'knowledge-graph',
        name: 'Knowledge Graph',
        description: 'Entity relationship strength in search graphs.',
        icon: 'Network',
        score: 88,
        status: 'healthy',
        metrics: [
            { label: 'Entity Strength', value: 95 }
        ],
        insights: [
            { id: 'k1', type: 'success', title: 'Strong CEO Association', description: 'Knowledge graph strongly links CEO to "AI Thought Leader".' }
        ],
        recommendations: ['Maintain Wikipedia page accuracy.']
    },
    {
        id: 'technical-seo',
        name: 'Technical SEO',
        description: 'Core web vitals and crawlability for AI bots.',
        icon: 'Code',
        score: 100,
        status: 'healthy',
        metrics: [
            { label: 'Crawl Budget', value: '100%' }
        ],
        insights: [],
        recommendations: []
    },
    {
        id: 'content-relevance',
        name: 'Content Relevance',
        description: 'Topical authority and semantic relevance.',
        icon: 'FileText',
        score: 72,
        status: 'warning',
        metrics: [
            { label: 'Topic Depth', value: 'Medium' }
        ],
        insights: [{ id: 'cr1', type: 'info', title: 'Blog stagnation', description: 'No new meaningful content in 14 days.' }],
        recommendations: ['Publish a new technical deep dive.']
    },
    {
        id: 'ux-signals',
        name: 'UX Signals',
        description: 'User engagement metrics that impact rankings.',
        icon: 'MousePointerClick',
        score: 80,
        status: 'healthy',
        metrics: [
            { label: 'Dwell Time', value: '2m 30s' }
        ],
        insights: [],
        recommendations: ['Optimize mobile LCP.']
    }
];
