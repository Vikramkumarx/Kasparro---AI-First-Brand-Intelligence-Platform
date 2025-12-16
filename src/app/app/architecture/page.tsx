"use client";

import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowDown, Database, Cpu, Search, Layout, FileJson, Sparkles, Bot, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  }
};

const pulseVariants = {
  animate: {
    opacity: [0.5, 1, 0.5],
    scale: [1, 1.02, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const lineVariants = {
  hidden: { height: 0 },
  visible: { height: "100%", transition: { duration: 1, ease: "easeInOut" } }
};

export default function ArchitecturePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-12">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            System Architecture
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
            Dynamic visualization of the Kasparro Intelligence Pipeline.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="relative space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Connecting Line Background */}
        <motion.div
          className="absolute left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 -z-0 -translate-x-1/2 rounded-full opacity-30"
          variants={lineVariants}
        />

        {/* Layer 1: Input */}
        <motion.div className="relative z-10" variants={itemVariants}>
          <div className="flex flex-col gap-2 mb-4 backdrop-blur-sm bg-background/50 p-4 rounded-lg border border-white/5">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <Database className="h-6 w-6 text-blue-400" />
              </div>
              <h2 className="text-xl font-semibold text-blue-200">1. Input Assembler</h2>
            </div>
            <p className="text-sm text-blue-200/70 ml-14">
              <strong>Data Collection:</strong> Aggregates raw data from web crawls (Common Crawl), real-time social streams (Twitter/Reddit), and Knowledge Graph entities to build a comprehensive brand profile.
            </p>
          </div>
          <Card className="border-blue-500/30 bg-blue-950/20 backdrop-blur-md">
            <CardContent className="p-6 grid md:grid-cols-3 gap-6">
              {["Common Crawl", "Social Feed", "Knowledge Graph"].map((item, i) => (
                <div key={i} className="p-4 rounded-lg bg-blue-900/40 border border-blue-500/20 text-center hover:bg-blue-800/60 transition-colors">
                  <div className="font-mono text-sm font-bold text-blue-300 mb-2">{item}</div>
                  <div className="h-1 w-full bg-blue-500/30 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-blue-500"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Arrow Animation */}
        <motion.div variants={pulseVariants} animate="animate" className="flex justify-center -my-2">
          <ArrowDown className="h-8 w-8 text-blue-400/80" />
        </motion.div>

        {/* Layer 2: Context Pack */}
        <motion.div className="relative z-10" variants={itemVariants}>
          <div className="flex items-center gap-4 mb-4 backdrop-blur-sm bg-background/50 p-2 rounded-lg border border-white/5 w-fit">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              <FileJson className="h-6 w-6 text-purple-400" />
            </div>
            <h2 className="text-xl font-semibold text-purple-200">2. ContextPack Builder</h2>
          </div>
          <Card className="bg-purple-950/20 border-purple-500/30 backdrop-blur-md overflow-hidden">
            <CardHeader className="pb-2 border-b border-purple-500/20 bg-purple-900/20">
              <div className="flex justify-between items-center">
                <CardTitle className="text-sm font-mono text-purple-300">ContextPack.json</CardTitle>
                <Badge variant="outline" className="text-purple-300 border-purple-500/50">Norm: Active</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <pre className="text-xs text-purple-200 p-4 overflow-x-auto font-mono leading-relaxed opacity-80" >
                {`{
  "brand": "Kasparro",
  "pipeline_id": "8f92-x9",
  "entities": [
    { "id": "kg:m/01", "confidence": 0.98, "sentiment": "positive" }
  ]
}`}
              </pre>
            </CardContent>
          </Card>
        </motion.div>

        {/* Arrow Animation */}
        <motion.div variants={pulseVariants} animate="animate" className="flex justify-center -my-2">
          <ArrowDown className="h-8 w-8 text-purple-400/80" />
        </motion.div>

        {/* Layer 2.5: LLM Simulation Environment */}
        <motion.div className="relative z-10" variants={itemVariants}>
          <div className="flex flex-col gap-2 mb-4 backdrop-blur-sm bg-background/50 p-4 rounded-lg border border-white/5">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-500/20 shadow-[0_0_15px_rgba(236,72,153,0.5)]">
                <Bot className="h-6 w-6 text-pink-400" />
              </div>
              <h2 className="text-xl font-semibold text-pink-200">2.5 LLM Simulation Env</h2>
            </div>
            <p className="text-sm text-pink-200/70 ml-14">
              <strong>The "Brain":</strong> Simulates how leading AI models perceive your brand.
              <br />
              • <strong>GPT-4:</strong> Reasoning Engine (Logic & Deep Analysis)
              <br />
              • <strong>Gemini:</strong> Context Window (Large Scale Data Retrieval)
              <br />
              • <strong>Perplexity:</strong> Live Retrieval (Real-time Web Access)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: "OpenAI GPT-4", role: "Reasoning Engine", status: "Active" },
              { name: "Google Gemini", role: "Context Window", status: "Active" },
              { name: "Perplexity", role: "Live Retrieval", status: "Queued" },
            ].map((llm, i) => (
              <motion.div
                key={llm.name}
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-lg bg-pink-950/20 border border-pink-500/30 backdrop-blur-md flex flex-col gap-2"
              >
                <div className="flex justify-between items-start">
                  <span className="font-bold text-pink-100">{llm.name}</span>
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_#22c55e]" />
                </div>
                <div className="text-xs text-pink-300/80">{llm.role}</div>

                {/* Simulated Processing Bar */}
                <div className="h-1 w-full bg-pink-500/10 rounded-full mt-2 overflow-hidden">
                  <motion.div
                    className="h-full bg-pink-500"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: i * 0.2 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Feedback Loop Visual */}
          <motion.div
            className="absolute -right-4 top-1/2 -translate-y-1/2 translate-x-full hidden lg:flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <div className="h-32 w-0.5 border-r border-dashed border-white/20" />
            <div className="p-2 rounded-full bg-white/5 border border-white/10">
              <RefreshCw className="h-4 w-4 text-muted-foreground animate-spin" style={{ animationDuration: "3s" }} />
            </div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-widest -rotate-90 origin-center translate-y-8">
              Reinforcement Loop
            </div>
          </motion.div>
        </motion.div>

        {/* Arrow Animation */}
        <motion.div variants={pulseVariants} animate="animate" className="flex justify-center -my-2">
          <ArrowDown className="h-8 w-8 text-pink-400/80" />
        </motion.div>

        {/* Layer 3: Audit Modules */}
        <motion.div className="relative z-10" variants={itemVariants}>
          <div className="flex flex-col gap-2 mb-4 backdrop-blur-sm bg-background/50 p-4 rounded-lg border border-white/5">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.5)]">
                <Cpu className="h-6 w-6 text-orange-400" />
              </div>
              <h2 className="text-xl font-semibold text-orange-200">3. Audit Engine</h2>
            </div>
            <p className="text-sm text-orange-200/70 ml-14">
              <strong>Scoring & Analysis:</strong> Evaluates the AI output to generate actionable scores. Checks for Citation Integrity (Links), Sentiment, and Competitive Gaps.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Citation Integrity", "Sentiment Analysis", "Competitor Gap", "Knowledge Graph", "Technical SEO", "Content Relevance", "UX Signals"].map((mod, i) => (
              <motion.div
                key={mod}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(249, 115, 22, 0.15)" }}
                className="p-3 text-xs font-medium border border-orange-500/30 rounded-md bg-orange-950/20 text-center shadow-sm text-orange-100 cursor-default"
              >
                {mod}
              </motion.div>
            ))}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="flex items-center justify-center p-3 border border-dashed border-orange-500/30 rounded-md text-orange-500"
            >
              <Sparkles className="h-4 w-4" />
            </motion.div>
          </div>
        </motion.div>

        {/* Arrow Animation */}
        <motion.div variants={pulseVariants} animate="animate" className="flex justify-center -my-2">
          <ArrowDown className="h-8 w-8 text-orange-400/80" />
        </motion.div>

        {/* Layer 4: Output Surfaces */}
        <motion.div className="relative z-10" variants={itemVariants}>
          <div className="flex items-center gap-4 mb-4 backdrop-blur-sm bg-background/50 p-2 rounded-lg border border-white/5 w-fit">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.5)]">
              <Layout className="h-6 w-6 text-green-400" />
            </div>
            <h2 className="text-xl font-semibold text-green-200">4. Output Surfaces</h2>
          </div>
          <Card className="border-green-500/30 bg-green-950/20 backdrop-blur-md">
            <CardContent className="p-6 flex justify-around gap-6">
              {[{ label: "Dashboard", color: "bg-green-500" }, { label: "API", color: "bg-blue-500" }, { label: "Report", color: "bg-purple-500" }].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5 }}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className={`h-12 w-20 rounded bg-black/40 border border-white/10 flex flex-col p-2 gap-1 group-hover:border-${item.color}/50 transition-colors`}>
                    <div className={`h-1.5 w-full ${item.color} rounded-full`} />
                    <div className="h-1.5 w-2/3 bg-white/10 rounded-full" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-white transition-colors">{item.label}</span>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
