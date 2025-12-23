"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"

export function Pricing() {
    const [isAnnual, setIsAnnual] = useState(true)
    const [visitors, setVisitors] = useState(1000)

    const plans = [
        {
            name: "Basic",
            desc: "For local businesses starting out",
            price: isAnnual ? 79 : 99,
            features: [
                "10 Quality Backlinks",
                "Monthly SEO Scorecard",
                "Email Support",
                "Basic Keyword Tracking"
            ]
        },
        {
            name: "Pro",
            desc: "For growing companies",
            price: isAnnual ? 159 : 199,
            popular: true,
            features: [
                "25 Quality Backlinks",
                "Weekly SEO Scorecard",
                "Priority Support",
                "Advanced Keyword Tracking",
                "Competitor Analysis"
            ]
        },
        {
            name: "Enterprise",
            desc: "For dominating your market",
            price: isAnnual ? 319 : 399,
            features: [
                "50+ Quality Backlinks",
                "Real-time Dashboard",
                "Dedicated Account Manager",
                "Custom Reporting",
                "API Access"
            ]
        }
    ]

    const calculateROI = () => {
        // Mock calculation: 30% increase
        return Math.floor(visitors * 1.3)
    }

    return (
        <section id="pricing" className="py-24 bg-background">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-muted-foreground mb-8">No contracts. Cancel anytime. Money-back guarantee.</p>

                    <div className="flex items-center justify-center space-x-4">
                        <Label htmlFor="billing-mode" className={!isAnnual ? "font-bold" : ""}>Monthly</Label>
                        <Switch id="billing-mode" checked={isAnnual} onCheckedChange={setIsAnnual} />
                        <div className="relative">
                            <Label htmlFor="billing-mode" className={isAnnual ? "font-bold" : ""}>Annual</Label>
                            <span className="absolute -top-6 -right-12 bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-bold transform rotate-12">
                                Save 20%
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className={`relative flex flex-col h-full ${plan.popular ? 'border-primary shadow-lg scale-105 z-10' : ''}`}>
                                {plan.popular && (
                                    <div className="absolute -top-4 left-0 right-0 flex justify-center">
                                        <Badge className="bg-primary hover:bg-primary px-4 py-1">Most Popular</Badge>
                                    </div>
                                )}
                                <CardHeader>
                                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                                    <CardDescription>{plan.desc}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <div className="mb-6">
                                        <span className="text-4xl font-bold">${plan.price}</span>
                                        <span className="text-muted-foreground">/mo</span>
                                    </div>
                                    <ul className="space-y-3">
                                        {plan.features.map((feature) => (
                                            <li key={feature} className="flex items-start">
                                                <Check className="h-5 w-5 text-emerald-500 mr-2 shrink-0" />
                                                <span className="text-sm">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                                <CardFooter className="flex flex-col space-y-4">
                                    <Button className={`w-full ${plan.popular ? 'bg-primary' : ''}`} variant={plan.popular ? 'default' : 'outline'}>
                                        Get Started
                                    </Button>

                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* ROI Calculator Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 max-w-2xl mx-auto"
                >
                    <Card className="border-primary/20 bg-card/50">
                        <CardHeader className="text-center pb-4">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <Calculator className="h-6 w-6 text-primary" />
                                <CardTitle className="text-xl">ROI Calculator</CardTitle>
                            </div>
                            <CardDescription>
                                See how much more traffic you could get with JoseOne
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-3">
                                <Label htmlFor="visitors-input" className="text-base">Current Monthly Visitors</Label>
                                <Input
                                    id="visitors-input"
                                    type="number"
                                    value={visitors}
                                    onChange={(e) => setVisitors(Number(e.target.value))}
                                    className="text-lg h-12"
                                    min={0}
                                />
                            </div>
                            <div className="p-6 bg-primary/10 rounded-lg text-center border border-primary/20">
                                <h4 className="text-sm font-medium text-muted-foreground mb-2">Potential Monthly Traffic</h4>
                                <p className="text-4xl font-bold text-primary">{calculateROI().toLocaleString()}</p>
                                <p className="text-sm text-muted-foreground mt-3">Based on average client results (30% increase)</p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    )
}
