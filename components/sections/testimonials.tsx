"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "CEO, TechStart Inc.",
        image: "/testimonials/sarah.jpg",
        content: "JoseOne transformed our online presence completely. Within 3 months, our organic traffic increased by 400%. The ROI has been incredible - we're now ranking #1 for our main keywords.",
        rating: 5,
    },
    {
        name: "Michael Chen",
        role: "Marketing Director, GrowthCo",
        image: "/testimonials/michael.jpg",
        content: "The AI-powered approach is a game changer. JoseOne's team delivered results faster than any agency we've worked with. Our lead generation has tripled since we started.",
        rating: 5,
    },
    {
        name: "Emily Rodriguez",
        role: "Founder, LocalBiz Pro",
        image: "/testimonials/emily.jpg",
        content: "As a small business owner, I was skeptical about SEO services. JoseOne proved me wrong. Their transparent reporting and consistent results made all the difference.",
        rating: 5,
    },
    {
        name: "David Kim",
        role: "CTO, InnovateTech",
        image: "/testimonials/david.jpg",
        content: "The technical SEO expertise at JoseOne is outstanding. They identified and fixed issues other agencies missed. Our page load times improved by 60% and rankings followed.",
        rating: 5,
    },
    {
        name: "Lisa Thompson",
        role: "Owner, Boutique Haven",
        image: "/testimonials/lisa.jpg",
        content: "JoseOne helped my e-commerce store compete with big brands. The backlink strategy they implemented brought in quality traffic that actually converts. Sales are up 250%!",
        rating: 5,
    },
    {
        name: "James Wilson",
        role: "VP Marketing, Enterprise Solutions",
        image: "/testimonials/james.jpg",
        content: "We've worked with many SEO agencies, but JoseOne stands out. Their data-driven approach and clear communication make them a true partner in our growth.",
        rating: 5,
    },
]

export function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-background overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
                    >
                        What Our Clients Say
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-muted-foreground max-w-2xl mx-auto"
                    >
                        Join hundreds of businesses that have transformed their online presence with JoseOne.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full bg-card border-border hover:border-primary/50 transition-colors">
                                <CardContent className="p-6 flex flex-col h-full">
                                    {/* Quote icon */}
                                    <Quote className="h-8 w-8 text-primary/30 mb-4" />

                                    {/* Rating */}
                                    <div className="flex gap-1 mb-4">
                                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className="h-5 w-5 fill-primary text-primary"
                                            />
                                        ))}
                                    </div>

                                    {/* Content */}
                                    <p className="text-foreground flex-1 mb-6 leading-relaxed">
                                        &ldquo;{testimonial.content}&rdquo;
                                    </p>

                                    {/* Author */}
                                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                                        <Avatar className="h-12 w-12">
                                            <AvatarImage src={testimonial.image} alt={testimonial.name} />
                                            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                                {testimonial.name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-semibold text-foreground">
                                                {testimonial.name}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {testimonial.role}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
