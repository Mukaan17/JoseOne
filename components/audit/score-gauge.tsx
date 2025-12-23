"use client"

import { motion } from "framer-motion"

interface ScoreGaugeProps {
    score: number
    label: string
    size?: number
    strokeWidth?: number
}

export function ScoreGauge({ score, label, size = 120, strokeWidth = 10 }: ScoreGaugeProps) {
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const offset = circumference - (score / 100) * circumference

    const getColor = (s: number) => {
        if (s >= 90) return "text-emerald-500"
        if (s >= 50) return "text-amber-500"
        return "text-red-500"
    }

    return (
        <div className="flex flex-col items-center">
            <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
                {/* Background Circle */}
                <svg width={size} height={size} className="transform -rotate-90">
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        className="text-slate-200 dark:text-slate-800"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeLinecap="round"
                        className={getColor(score)}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className={`text-3xl font-bold ${getColor(score)}`}
                    >
                        {score}
                    </motion.span>
                </div>
            </div>
            <span className="mt-2 font-medium text-muted-foreground">{label}</span>
            <BadgeScore score={score} />
        </div>
    )
}

function BadgeScore({ score }: { score: number }) {
    let text = "Poor"
    let color = "bg-red-100 text-red-800"

    if (score >= 90) {
        text = "Excellent"
        color = "bg-emerald-100 text-emerald-800"
    } else if (score >= 50) {
        text = "Average"
        color = "bg-amber-100 text-amber-800"
    }

    return (
        <span className={`text-xs px-2 py-0.5 rounded-full font-bold mt-1 ${color}`}>
            {text}
        </span>
    )
}
