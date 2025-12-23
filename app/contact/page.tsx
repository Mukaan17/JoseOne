"use client"

import { motion } from "framer-motion"
import { ContactWizard } from "@/components/forms/contact-wizard"
import { Mail, MapPin, Phone } from "lucide-react"
import { PageTransition } from "@/components/page-transition"

const contactInfo = [
    {
        icon: Mail,
        title: "Email Us",
        lines: ["hello@joseone.com", "support@joseone.com"],
    },
    {
        icon: MapPin,
        title: "Visit Us",
        lines: ["123 SEO Street, Suite 100", "San Francisco, CA 94107"],
    },
    {
        icon: Phone,
        title: "Call Us",
        lines: ["(555) 123-4567", "Mon-Fri 9am-6pm PST"],
    },
]

export default function ContactPage() {
    return (
        <PageTransition>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-20">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="space-y-8"
                        >
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-primary">
                                    Let's Grow Your Business
                                </h1>
                                <p className="text-xl text-muted-foreground">
                                    Ready to dominate the search results? Fill out the form to get a custom strategy session.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {contactInfo.map((item, index) => (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 + index * 0.1 }}
                                        className="flex items-start space-x-4"
                                    >
                                        <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                                            <item.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">{item.title}</h3>
                                            {item.lines.map((line, i) => (
                                                <p key={i} className="text-muted-foreground">{line}</p>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Wizard Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <ContactWizard />
                        </motion.div>
                    </div>
                </div>
            </div>
        </PageTransition>
    )
}
