"use client"

import { motion } from "framer-motion"
import { Search, Settings, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const steps = [
    {
        displayTitle: "Analyze",
        title: "Comprehensive Analysis",
        description: "We analyze your website and competitors to create a custom SEO strategy tailored to your niche.",
        icon: Search,
    },
    {
        displayTitle: "Optimize",
        title: "AI & Expert Optimization",
        description: "Our AI-powered tools build quality backlinks and optimize your content for maximum relevance.",
        icon: Settings,
    },
    {
        displayTitle: "Grow",
        title: "Watch Your Traffic Soar",
        description: "Watch your rankings climb and your organic traffic increase month over month as domain authority grows.",
        icon: TrendingUp,
    },
]

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-muted/30 relative overflow-hidden">

            <div className="container px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
                    >
                        How JoseOne Works
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-muted-foreground max-w-2xl mx-auto"
                    >
                        Three simple steps to higher rankings and more customers.
                    </motion.p>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative flex flex-col items-center text-center"
                        >
                            {/* Icon Circle */}
                            <div className="mb-6 relative group">
                                <div className="absolute -inset-4 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="h-24 w-24 rounded-full bg-background border-4 border-primary/10 flex items-center justify-center shadow-lg relative z-10 transition-transform group-hover:scale-105">
                                    <step.icon className="h-10 w-10 text-primary" />
                                </div>
                                <div className="absolute top-0 right-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm border-2 border-background shadow-sm z-20">
                                    {index + 1}
                                </div>
                            </div>

                            {/* Content Card */}
                            <Card className="w-full max-w-sm border-none shadow-none bg-transparent">
                                <CardContent className="p-0">
                                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {step.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
