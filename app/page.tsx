"use client"

import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaSection } from "@/components/sections/cta-section";
import { PageTransition } from "@/components/page-transition";

export default function Home() {
    return (
        <PageTransition>
            <main>
                <Hero />
                <HowItWorks />
                <Pricing />
                <Testimonials />
                <CtaSection />
            </main>
        </PageTransition>
    );
}
