"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AuditResults } from "@/components/audit/audit-results"
import { PageTransition } from "@/components/page-transition"

export default function AuditPage() {
    const [url, setUrl] = useState("")
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
    const [results, setResults] = useState(null)

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!url) return isValidUrl(url)

        setStatus("loading")
        try {
            const res = await fetch("/api/audit", {
                method: "POST",
                body: JSON.stringify({ url }),
            })
            const data = await res.json()
            setResults(data)
            setStatus("success")
        } catch (err) {
            console.error(err)
            setStatus("error")
        }
    }

    function isValidUrl(string: string) {
        try {
            new URL(string.startsWith('http') ? string : `https://${string}`);
            return true;
        } catch (_) {
            return false;
        }
    }

    return (
        <PageTransition>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-20">
                <div className="container px-4 md:px-6 max-w-5xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-primary">
                            Instant SEO Audit
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            See why your competitors are ranking higher. Enter your URL below.
                        </p>
                    </div>

                    {/* Search Bar */}
                    {status !== "success" && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-2xl mx-auto mb-16"
                        >
                            <form onSubmit={handleAnalyze} className="relative flex shadow-xl rounded-lg">
                                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                                    <Search className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <Input
                                    type="text"
                                    placeholder="example.com"
                                    className="pl-10 h-14 text-lg rounded-r-none border-r-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                />
                                <Button
                                    type="submit"
                                    size="lg"
                                    disabled={status === "loading" || !url}
                                    className="h-14 rounded-l-none px-8 text-lg bg-blue-600 hover:bg-blue-500"
                                >
                                    {status === "loading" ? <Loader2 className="h-5 w-5 animate-spin" /> : "Analyze"}
                                </Button>
                            </form>
                            {status === "error" && (
                                <p className="text-red-500 mt-2 text-center">Something went wrong. Please try again.</p>
                            )}
                        </motion.div>
                    )}

                    {/* Loading State */}
                    {status === "loading" && (
                        <div className="text-center py-12">
                            <div className="mb-4">
                                <div className="h-2 w-48 bg-slate-200 rounded-full mx-auto overflow-hidden">
                                    <motion.div
                                        className="h-full bg-blue-600"
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 2 }}
                                    />
                                </div>
                            </div>
                            <p className="text-muted-foreground animate-pulse">Analyzing meta tags...</p>
                        </div>
                    )}

                    {/* Results */}
                    {status === "success" && results && (
                        <AuditResults
                            data={results}
                            onReset={() => {
                                setStatus("idle")
                                setUrl("")
                                setResults(null)
                            }}
                        />
                    )}

                </div>
            </div>
        </PageTransition>
    )
}
