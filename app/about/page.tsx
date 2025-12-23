"use client"

import { motion } from "framer-motion"
import { Linkedin, Twitter, Mail, Target, Lightbulb, Users, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { PageTransition } from "@/components/page-transition"
import Link from "next/link"

const values = [
    {
        icon: Target,
        title: "Results-Driven",
        description: "We focus on measurable outcomes that directly impact your bottom line.",
    },
    {
        icon: Lightbulb,
        title: "Innovation First",
        description: "We leverage cutting-edge AI technology to stay ahead of SEO trends.",
    },
    {
        icon: Users,
        title: "Client Partnership",
        description: "Your success is our success. We work alongside you as true partners.",
    },
    {
        icon: Heart,
        title: "Transparency",
        description: "No hidden fees, no black-box tactics. You always know what we're doing and why.",
    },
]

const team = [
    {
        name: "Jose Martinez",
        role: "Founder & CEO",
        image: "/team/jose.jpg",
        bio: "15+ years in digital marketing. Previously led SEO at Fortune 500 companies. Passionate about making enterprise-level SEO accessible to all businesses.",
        linkedin: "#",
        twitter: "#",
    },
    {
        name: "Sarah Chen",
        role: "Head of AI & Technology",
        image: "/team/sarah.jpg",
        bio: "Former Google engineer with expertise in machine learning. Sarah architects our AI systems that power smarter SEO strategies.",
        linkedin: "#",
        twitter: "#",
    },
    {
        name: "Michael Thompson",
        role: "Director of Client Success",
        image: "/team/michael.jpg",
        bio: "Dedicated to ensuring every client achieves their goals. Michael brings 10+ years of agency experience to the table.",
        linkedin: "#",
        twitter: "#",
    },
    {
        name: "Emily Rodriguez",
        role: "Lead SEO Strategist",
        image: "/team/emily.jpg",
        bio: "SEO specialist with a track record of ranking competitive keywords. Emily develops customized strategies for each client.",
        linkedin: "#",
        twitter: "#",
    },
    {
        name: "David Kim",
        role: "Content & Outreach Lead",
        image: "/team/david.jpg",
        bio: "Expert in content marketing and link building. David ensures our clients get high-quality backlinks that matter.",
        linkedin: "#",
        twitter: "#",
    },
    {
        name: "Lisa Patel",
        role: "Analytics Manager",
        image: "/team/lisa.jpg",
        bio: "Data-driven decision maker. Lisa transforms complex analytics into actionable insights for our clients.",
        linkedin: "#",
        twitter: "#",
    },
]

export default function AboutPage() {
    return (
        <PageTransition>
            <main className="pt-20">
                {/* Hero Section */}
                <section className="py-24 bg-navy relative overflow-hidden">
                    <div className="absolute inset-0">
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.2, 0.3, 0.2],
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-3xl"
                        />
                    </div>

                    <div className="container px-4 md:px-6 relative z-10">
                        <div className="max-w-3xl mx-auto text-center">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
                            >
                                About{" "}
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                                    JoseOne
                                </span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-lg md:text-xl text-muted-foreground"
                            >
                                We&apos;re on a mission to democratize SEO and help businesses of all sizes
                                compete on Google&apos;s first page using the power of artificial intelligence.
                            </motion.p>
                        </div>
                    </div>
                </section>

                {/* Our Story Section */}
                <section className="py-24 bg-background">
                    <div className="container px-4 md:px-6">
                        <div className="max-w-4xl mx-auto">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-center mb-12"
                            >
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Our Story</h2>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="prose prose-lg dark:prose-invert max-w-none"
                            >
                                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                                    JoseOne was founded with a simple observation: small and medium businesses were being left behind
                                    in the SEO race. While big corporations had access to expensive agencies and cutting-edge tools,
                                    smaller companies struggled to compete for visibility online.
                                </p>
                                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                                    We set out to change that. By combining artificial intelligence with proven SEO strategies,
                                    we&apos;ve created a service that delivers enterprise-level results at prices any business can afford.
                                    Our AI-powered approach allows us to analyze data faster, identify opportunities more accurately,
                                    and build quality backlinks more efficiently than traditional agencies.
                                </p>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    Today, we&apos;ve helped over 500 businesses climb to page one of Google, generating millions
                                    in additional revenue for our clients. But we&apos;re just getting started. Our vision is a world
                                    where every business, regardless of size, can compete and win in organic search.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-24 bg-muted/30">
                    <div className="container px-4 md:px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Our Values</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                The principles that guide everything we do at JoseOne.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                            {values.map((value, index) => (
                                <motion.div
                                    key={value.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="h-full bg-card border-border hover:border-primary/50 transition-colors text-center">
                                        <CardContent className="p-6">
                                            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                                                <value.icon className="h-7 w-7 text-primary" />
                                            </div>
                                            <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                                            <p className="text-muted-foreground text-sm">{value.description}</p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Meet the Team Section */}
                <section id="team" className="py-24 bg-background">
                    <div className="container px-4 md:px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Meet the Team</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                The talented individuals behind JoseOne&apos;s success. We&apos;re passionate about SEO
                                and dedicated to helping your business grow.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {team.map((member, index) => (
                                <motion.div
                                    key={member.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="h-full bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg group">
                                        <CardContent className="p-6">
                                            <div className="flex flex-col items-center text-center">
                                                <Avatar className="h-24 w-24 mb-4 ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all">
                                                    <AvatarImage src={member.image} alt={member.name} />
                                                    <AvatarFallback className="bg-primary/10 text-primary text-xl font-semibold">
                                                        {member.name
                                                            .split(" ")
                                                            .map((n) => n[0])
                                                            .join("")}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                                                <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
                                                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                                                    {member.bio}
                                                </p>
                                                <div className="flex gap-3">
                                                    <a
                                                        href={member.linkedin}
                                                        className="text-muted-foreground hover:text-primary transition-colors"
                                                        aria-label={`${member.name}'s LinkedIn`}
                                                    >
                                                        <Linkedin className="h-5 w-5" />
                                                    </a>
                                                    <a
                                                        href={member.twitter}
                                                        className="text-muted-foreground hover:text-primary transition-colors"
                                                        aria-label={`${member.name}'s Twitter`}
                                                    >
                                                        <Twitter className="h-5 w-5" />
                                                    </a>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 bg-navy">
                    <div className="container px-4 md:px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="max-w-3xl mx-auto text-center"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                                Ready to Work with Us?
                            </h2>
                            <p className="text-lg text-muted-foreground mb-8">
                                Let&apos;s discuss how JoseOne can help your business reach new heights in organic search.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button
                                    asChild
                                    size="lg"
                                    className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                                >
                                    <Link href="/contact">Schedule a Consultation</Link>
                                </Button>
                                <Button
                                    asChild
                                    size="lg"
                                    variant="outline"
                                    className="h-12 px-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
                                >
                                    <Link href="/audit">Try Free SEO Audit</Link>
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>
        </PageTransition>
    )
}
