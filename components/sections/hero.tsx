"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowRight, Sparkles, TrendingUp, Users, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useChat } from "@/components/chat/chat-context"

const stats = [
    { icon: TrendingUp, value: "300%", label: "Average Traffic Increase" },
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Zap, value: "60", label: "Days to See Results" },
]

export function Hero() {
    const [websiteUrl, setWebsiteUrl] = useState("")
    const router = useRouter()
    const { openChat } = useChat()

    const handleAudit = () => {
        if (websiteUrl.trim()) {
            router.push(`/audit?url=${encodeURIComponent(websiteUrl)}`)
        } else {
            router.push("/audit")
        }
    }

    const handleGetStarted = () => {
        router.push("/contact")
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleAudit()
        }
    }

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy pt-20">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy via-background to-navy opacity-90" />

            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                    className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-secondary/20 rounded-full blur-3xl"
                />
            </div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                            <Sparkles className="w-4 h-4 mr-2" />
                            AI-Powered SEO Solutions
                        </span>
                    </motion.div>

                    {/* Main headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                    >
                        Get Your Business on{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                            Google&apos;s First Page
                        </span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground max-w-2xl"
                    >
                        JoseOne uses cutting-edge AI to build quality backlinks and boost your search rankings.
                        See real results in as little as 60 days.
                    </motion.p>

                    {/* Website URL input */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="w-full max-w-xl"
                    >
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="flex-1 relative">
                                <Input
                                    type="url"
                                    placeholder="Enter your website URL for a free audit"
                                    value={websiteUrl}
                                    onChange={(e) => setWebsiteUrl(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    className="h-14 pl-4 pr-4 text-base bg-card border-border placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                                />
                            </div>
                            <Button
                                onClick={handleAudit}
                                size="lg"
                                className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all hover:scale-105"
                            >
                                Free SEO Audit
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </div>
                    </motion.div>

                    {/* CTA buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Button
                            onClick={handleGetStarted}
                            size="lg"
                            className="h-12 px-8 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold transition-all hover:scale-105"
                        >
                            Get Started Today
                        </Button>
                        <Button
                            onClick={openChat}
                            size="lg"
                            variant="outline"
                            className="h-12 px-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold transition-all"
                        >
                            Talk to Our AI Assistant
                        </Button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-border/50 mt-8 w-full max-w-3xl"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                                className="flex flex-col items-center space-y-2"
                            >
                                <stat.icon className="h-8 w-8 text-primary" />
                                <span className="text-3xl font-bold text-primary">{stat.value}</span>
                                <span className="text-sm text-muted-foreground">{stat.label}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
