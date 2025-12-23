"use client"

import { motion } from "framer-motion"
import { Check, AlertTriangle, XCircle, Download } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScoreGauge } from "@/components/audit/score-gauge"
import { Input } from "@/components/ui/input"
import { useState } from "react"

interface AuditResultsProps {
    data: any
    onReset: () => void
}

export function AuditResults({ data, onReset }: AuditResultsProps) {
    const [email, setEmail] = useState("")
    const [sent, setSent] = useState(false)

    const handleDownload = (e: React.FormEvent) => {
        e.preventDefault()
        setSent(true)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Audit Results for {data.url}</h2>
                <p className="text-muted-foreground">Keep reading to see where you can improve.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardContent className="pt-6">
                        <ScoreGauge score={data.scores.overall} label="Overall Score" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <ScoreGauge score={data.scores.performance} label="Performance" size={100} strokeWidth={8} />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <ScoreGauge score={data.scores.seo} label="SEO" size={100} strokeWidth={8} />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <ScoreGauge score={data.scores.accessibility} label="Accessibility" size={100} strokeWidth={8} />
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Issues Found</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {data.issues.map((issue: any, i: number) => (
                                    <li key={i} className="flex items-start p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                        {issue.type === 'error' && <XCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5" />}
                                        {issue.type === 'warning' && <AlertTriangle className="h-5 w-5 text-amber-500 mr-3 mt-0.5" />}
                                        {issue.type === 'success' && <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />}

                                        <div>
                                            <span className="font-medium text-sm">{issue.message}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="bg-primary/5 border-primary/20">
                        <CardHeader>
                            <CardTitle className="text-lg">Get the Full Report</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {!sent ? (
                                <form onSubmit={handleDownload} className="space-y-4">
                                    <p className="text-sm text-muted-foreground">
                                        Enter your email to receive a detailed 20-page PDF analysis and custom action plan.
                                    </p>
                                    <Input
                                        placeholder="name@company.com"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <Button type="submit" className="w-full gap-2">
                                        <Download className="h-4 w-4" />
                                        Send Me The Report
                                    </Button>
                                </form>
                            ) : (
                                <div className="text-center py-4">
                                    <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Check className="h-6 w-6" />
                                    </div>
                                    <h4 className="font-bold text-emerald-800">Sent!</h4>
                                    <p className="text-sm text-emerald-600">Check your inbox.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Button variant="outline" onClick={onReset} className="w-full">
                        Analyze Another URL
                    </Button>
                </div>
            </div>
        </motion.div>
    )
}
