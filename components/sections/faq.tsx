"use client"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        question: "How long does it take to see results?",
        answer: "Most clients start seeing significant movement in rankings within 60-90 days. SEO is a long-term strategy, but our AI-driven approach often accelerates the initial indexing and optimization phase."
    },
    {
        question: "Do you offer a money-back guarantee?",
        answer: "Yes! We offer a 30-day money-back guarantee. If you're not satisfied with our service in the first month, we'll refund your subscription, no questions asked."
    },
    {
        question: "Can I upgrade or downgrade my plan?",
        answer: "Absolutely. You can change your plan at any time from your dashboard. Changes take effect on the next billing cycle."
    },
    {
        question: "Do I need to sign a contract?",
        answer: "No contracts. All our plans are month-to-month. You can cancel anytime without penalty."
    },
    {
        question: "What makes your 'AI' SEO different?",
        answer: "Traditional agencies rely on manual tasks and gut feeling. We use Google Gemini to analyze millions of data points, identifying keyword gaps and content opportunities that humans might miss, and then automate the implementation."
    }
]

export function Faq() {
    return (
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
            <div className="container px-4 md:px-6 max-w-3xl mx-auto">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground">Everything you need to know about our services.</p>
                </div>

                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
