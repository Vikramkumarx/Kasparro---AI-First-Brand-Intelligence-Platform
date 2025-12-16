import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowRight, Database, FileOutput, Grip, Layers, Search } from "lucide-react";
import Link from "next/link";

export default function PlatformPage() {
    return (
        <div className="flex flex-col min-h-screen py-12 md:py-20 container px-4 md:px-8">
            <div className="mx-auto max-w-4xl text-center mb-16">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
                    The Kasparro Engine
                </h1>
                <p className="text-xl text-muted-foreground">
                    From raw data to actionable AI-Search insights.
                    Understanding our 3-stage intelligence pipeline.
                </p>
            </div>

            {/* Pipeline Visual */}
            <div className="relative border rounded-xl bg-muted/10 p-8 lg:p-12 mb-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start relative z-10">
                    {/* Stage 1 */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
                            <Database className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold">1. Ingest</h3>
                        <p className="text-sm text-muted-foreground">
                            We crawl trusted domains, industry databases, and knowledge graphs to understand your brand's footprint.
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                            <Badge variant="outline">Common Crawl</Badge>
                            <Badge variant="outline">Wikipedia</Badge>
                            <Badge variant="outline">G2/Capterra</Badge>
                        </div>
                    </div>

                    {/* Stage 2 */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center dark:bg-purple-900/30">
                            <Grip className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                        </div>
                        <h3 className="text-xl font-bold">2. Analyze</h3>
                        <p className="text-sm text-muted-foreground">
                            Our 7 specialized modules process the data using LLMs to score sentiment, authority, and relevance.
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                            <Badge variant="outline">GPT-4o</Badge>
                            <Badge variant="outline">Semantic Search</Badge>
                        </div>
                    </div>

                    {/* Stage 3 */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center dark:bg-green-900/30">
                            <FileOutput className="h-8 w-8 text-green-600 dark:text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold">3. Optimize</h3>
                        <p className="text-sm text-muted-foreground">
                            Receive actionable playbooks to improve your visibility in AI generated answers.
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                            <Badge variant="outline">Live Dashboard</Badge>
                            <Badge variant="outline">API Alerts</Badge>
                        </div>
                    </div>
                </div>

                {/* Connector Line (Desktop) */}
                <div className="hidden md:block absolute top-[90px] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 -z-0 opacity-50" />
            </div>

            {/* Modules Deep Dive */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                <div>
                    <h2 className="text-3xl font-bold mb-4">Input Assembler & Context Pack</h2>
                    <p className="text-muted-foreground text-lg mb-6">
                        Unlike traditional crawlers that just look for H1 tags, Kasparro builds a complete "Context Pack" for your brand.
                        This includes verifying your entity in the Knowledge Graph and analyzing semantic proximity to key industry topics.
                    </p>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-2">
                            <Search className="h-5 w-5 text-primary" />
                            <span>Semantic Proximity Scoring</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Layers className="h-5 w-5 text-primary" />
                            <span>Cross-referencing 50+ Authority Sites</span>
                        </li>
                    </ul>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Sample Output: Trust Score</CardTitle>
                        <CardDescription>How an LLM perceives your reliability.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="font-medium">Forbes Mention</span>
                                <Badge variant="success">Verified</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-medium">SSL/Security</span>
                                <Badge variant="success">Pass</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-medium">User Sentiment</span>
                                <Badge variant="warning">Neutral</Badge>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="text-center">
                <h2 className="text-2xl font-bold mb-6">Ready to see your real score?</h2>
                <Link href="/app/dashboard">
                    <Button size="lg" className="gap-2">
                        Enter Product Dashboard <ArrowRight className="h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
