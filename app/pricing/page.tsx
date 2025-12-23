"use client"

import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { CtaSection } from "@/components/sections/cta-section";
import { PageTransition } from "@/components/page-transition";

export default function PricingPage() {
    return (
        <PageTransition>
            <div className="pt-20">
                <Pricing />
                <Faq />
                <CtaSection />
            </div>
        </PageTransition>
    );
}
