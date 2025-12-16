"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowRight, BarChart3, Bot, Search, ShieldCheck, Zap, Sparkles, Globe } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();
    const [url, setUrl] = useState("");
    const [scanning, setScanning] = useState(false);

    const handleScan = (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) return;
        setScanning(true);
        // Simulate scan delay for effect
        setTimeout(() => {
            router.push('/app/dashboard');
        }, 1500);
    };

    return (
        <div className="flex flex-col min-h-screen overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative px-6 pt-14 lg:px-8 bg-black pb-20 md:pb-32 overflow-hidden">
                {/* Background Grid Animation */}
                <div className="absolute inset-0 z-0 opacity-20"
                    style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-0" />

                {/* Glowing Orb Effect */}
                <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
                <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[100px] mix-blend-screen" />

                <div className="relative z-10 mx-auto max-w-3xl py-20 sm:py-32 lg:py-40 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="hidden sm:mb-8 sm:flex sm:justify-center">
                            <Badge variant="secondary" className="px-4 py-1 text-sm rounded-full cursor-default bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-sm">
                                <Sparkles className="w-3 h-3 mr-2 text-yellow-400" /> v1.0 Public Beta is Live
                            </Badge>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight lg:text-7xl mb-6 text-white pb-2">
                            Dominate the <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">AI-First Search Era</span>
                        </h1>
                        <p className="mt-6 text-xl leading-8 text-gray-400 max-w-2xl mx-auto">
                            Stop optimizing for 10 blue links. Optimize for the new gatekeepers:
                            <span className="text-white font-semibold ml-1">ChatGPT, Gemini, and Perplexity.</span>
                        </p>

                        {/* Interactive Scan Input */}
                        <div className="mt-10 max-w-md mx-auto relative">
                            <form onSubmit={handleScan} className="relative flex items-center">
                                <Search className="absolute left-3 w-5 h-5 text-gray-500" />
                                <Input
                                    className="pl-10 pr-32 h-14 rounded-full bg-white/10 border-white/10 text-white placeholder:text-gray-500 text-lg focus-visible:ring-primary/50"
                                    placeholder="Enter your domain (e.g. acme.com)"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                />
                                <div className="absolute right-1.5">
                                    <Button
                                        size="lg"
                                        type="submit"
                                        className="h-11 rounded-full px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white border-0 transition-all duration-300"
                                        disabled={scanning}
                                    >
                                        {scanning ? (
                                            <span className="flex items-center gap-2">
                                                <span className="w-2 h-2 bg-white rounded-full animate-bounce" />
                                                <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-100" />
                                                <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-200" />
                                            </span>
                                        ) : (
                                            "Audit Now"
                                        )}
                                    </Button>
                                </div>
                            </form>
                            <p className="text-xs text-gray-500 mt-3">Free instant analysis. No credit card required.</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Trusted By Ticker */}
            <div className="bg-black/90 border-y border-white/5 py-8 overflow-hidden">
                <div className="container px-4 text-center">
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">Optimized For</p>
                    <div className="flex justify-center items-center gap-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 flex-wrap">
                        {/* Simple text logos for demo purpose - in prod utilize generic SVGs */}
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><Bot className="w-6 h-6 text-green-400" /> OpenAI</div>
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><Search className="w-6 h-6 text-blue-400" /> Google Search</div>
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><Sparkles className="w-6 h-6 text-blue-300" /> Gemini</div>
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><Globe className="w-6 h-6 text-teal-400" /> Perplexity</div>
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><Zap className="w-6 h-6 text-orange-400" /> Claude</div>
                    </div>
                </div>
            </div>

            {/* Why AI-SEO Section */}
            <section className="py-24 bg-zinc-950">
                <div className="container px-4 md:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">Why Traditional SEO is Dead</h2>
                        <p className="mt-4 text-lg text-gray-400">
                            Search is shifting from indexed keywords to semantic understanding. Your brand needs to be understood, not just indexed.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card className="bg-zinc-900 border-white/10 hover:border-primary/50 transition-all hover:scale-105 duration-300 group">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                                    <Search className="w-6 h-6 text-blue-400" />
                                </div>
                                <CardTitle className="text-white">Keyword vs. Context</CardTitle>
                            </CardHeader>
                            <CardContent className="text-gray-400">
                                Old SEO chased keywords. AI search connects entities. We verify your Knowledge Graph strength.
                            </CardContent>
                        </Card>
                        <Card className="bg-zinc-900 border-white/10 hover:border-purple-500/50 transition-all hover:scale-105 duration-300 group">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                                    <BarChart3 className="w-6 h-6 text-purple-400" />
                                </div>
                                <CardTitle className="text-white">Links vs. Citations</CardTitle>
                            </CardHeader>
                            <CardContent className="text-gray-400">
                                Backlinks are easily gamed. LLMs value authoritative citations and sentiment. We measure true brand authority.
                            </CardContent>
                        </Card>
                        <Card className="bg-zinc-900 border-white/10 hover:border-green-500/50 transition-all hover:scale-105 duration-300 group">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                                    <Bot className="w-6 h-6 text-green-400" />
                                </div>
                                <CardTitle className="text-white">Clicks vs. Answers</CardTitle>
                            </CardHeader>
                            <CardContent className="text-gray-400">
                                Users want answers, not clicks. We help you become the referenced source in AI generated responses.
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Modules Overview */}
            <section className="py-24 bg-black">
                <div className="container px-4 md:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">7 Modules for Total Coverage</h2>
                        <p className="mt-4 text-lg text-gray-400">
                            Our proprietary engine analyzes your brand across seven critical dimensions.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Citation Integrity", icon: ShieldCheck, color: "text-blue-400" },
                            { title: "Sentiment Analysis", icon: Zap, color: "text-yellow-400" },
                            { title: "Competitor Gap", icon: BarChart3, color: "text-red-400" },
                            { title: "Knowledge Graph", icon: Bot, color: "text-purple-400" },
                            { title: "Technical SEO", icon: Search, color: "text-green-400" },
                            { title: "Content Relevance", icon: ArrowRight, color: "text-pink-400" },
                            { title: "UX Signals", icon: StarIcon, color: "text-orange-400" },
                        ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center p-6 border border-white/10 rounded-lg hover:bg-white/5 transition-colors cursor-default group">
                                <item.icon className={`h-10 w-10 ${item.color} mb-4 group-hover:scale-110 transition-transform`} />
                                <h3 className="font-semibold text-gray-200">{item.title}</h3>
                            </div>
                        ))}
                        <div className="flex flex-col items-center justify-center p-6 border border-white/10 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                            <Link href="/platform" className="text-primary font-medium hover:underline flex items-center gap-2">View All Details <ArrowRight className="w-4 h-4" /></Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function StarIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    )
}
