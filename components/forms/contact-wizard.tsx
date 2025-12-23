"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import confetti from "canvas-confetti"
import { Loader2, ChevronRight, ChevronLeft, Check, Calendar } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const formSchema = z.object({
    // Step 1
    website: z.string().url("Please enter a valid URL").optional().or(z.literal('')),
    // Step 2
    goals: z.array(z.string()).min(1, "Select at least one goal"),
    // Step 3
    businessName: z.string().min(2, "Business name is required"),
    industry: z.string().min(1, "Select an industry"),
    budget: z.number().min(0),
    // Step 4
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

const INITIAL_DATA: FormData = {
    website: "",
    goals: [],
    businessName: "",
    industry: "",
    budget: 1000,
    name: "",
    email: "",
    phone: "",
}

const STEPS = [
    { id: 1, title: "Website", description: "Let's analyze your current presence" },
    { id: 2, title: "Goals", description: "What do you want to achieve?" },
    { id: 3, title: "Business", description: "Tell us about your company" },
    { id: 4, title: "Contact", description: "How can we reach you?" },
]

export function ContactWizard() {
    const [step, setStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [progress, setProgress] = useState(25)

    // Load from local storage
    const loadSavedData = () => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('joseone-contact-form')
            return saved ? JSON.parse(saved) : INITIAL_DATA
        }
        return INITIAL_DATA
    }

    const { register, handleSubmit, watch, setValue, formState: { errors }, trigger } = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: loadSavedData()
    })

    const formData = watch()

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('joseone-contact-form', JSON.stringify(formData))
    }, [formData])

    const nextStep = async () => {
        let isValid = false
        if (step === 1) isValid = await trigger("website")
        if (step === 2) isValid = await trigger("goals")
        if (step === 3) isValid = await trigger(["businessName", "industry", "budget"])

        if (isValid) {
            setStep(s => s + 1)
            setProgress(((step + 1) / STEPS.length) * 100)
        }
    }

    const prevStep = () => {
        setStep(s => s - 1)
        setProgress(((step - 1) / STEPS.length) * 100)
    }

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true)
        // Simulate API
        await new Promise(resolve => setTimeout(resolve, 2000))
        setIsSubmitting(false)
        setIsSuccess(true)
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        })
        localStorage.removeItem('joseone-contact-form')
    }

    if (isSuccess) {
        return (
            <Card className="w-full max-w-2xl mx-auto text-center py-12">
                <CardContent className="space-y-6">
                    <div className="mx-auto w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                        <Check className="h-10 w-10 text-emerald-600" />
                    </div>
                    <h2 className="text-3xl font-bold">Thanks, {formData.name}!</h2>
                    <p className="text-muted-foreground text-lg">
                        We've received your request. We'll be in touch within 24 hours.
                    </p>
                    <div className="p-4 border rounded-lg bg-slate-50 dark:bg-slate-900 mt-8">
                        <h3 className="font-semibold mb-2 flex items-center justify-center gap-2">
                            <Calendar className="h-4 w-4" />
                            Want to skip the line?
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">Book a 15-min discovery call right now.</p>
                        <Button variant="outline" className="w-full sm:w-auto">Schedule Call</Button>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="w-full max-w-2xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8 space-y-2">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>Step {step} of 4</span>
                    <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            <Card className="shadow-lg border-t-4 border-t-primary">
                <CardHeader>
                    <CardTitle className="text-2xl">{STEPS[step - 1].title}</CardTitle>
                    <CardDescription>{STEPS[step - 1].description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                {/* Step 1: Website */}
                                {step === 1 && (
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="website">Website URL (Optional)</Label>
                                            <Input
                                                id="website"
                                                placeholder="https://example.com"
                                                {...register("website")}
                                            />
                                            {errors.website && <p className="text-red-500 text-sm">{errors.website.message}</p>}
                                            <p className="text-sm text-muted-foreground">We'll run a preliminary audit before our call.</p>
                                        </div>
                                    </div>
                                )}

                                {/* Step 2: Goals */}
                                {step === 2 && (
                                    <div className="space-y-4">
                                        <Label className="text-base">What are your primary goals? (Select all that apply)</Label>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {["Increase Traffic", "Rank Higher", "Get More Leads", "Beat Competitors", "Brand Awareness", "Other"].map((goal) => (
                                                <div key={goal} className="flex items-center space-x-2 border p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer transition-colors"
                                                    onClick={() => {
                                                        const current = watch("goals");
                                                        if (current.includes(goal)) {
                                                            setValue("goals", current.filter(g => g !== goal));
                                                        } else {
                                                            setValue("goals", [...current, goal]);
                                                        }
                                                    }}>
                                                    <Checkbox
                                                        checked={watch("goals").includes(goal)}
                                                        onCheckedChange={(checked) => {
                                                            if (checked) setValue("goals", [...formData.goals, goal]);
                                                            else setValue("goals", formData.goals.filter(g => g !== goal));
                                                        }}
                                                    />
                                                    <span className="font-medium text-sm">{goal}</span>
                                                </div>
                                            ))}
                                        </div>
                                        {errors.goals && <p className="text-red-500 text-sm">{errors.goals.message}</p>}
                                    </div>
                                )}

                                {/* Step 3: Business */}
                                {step === 3 && (
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="businessName">Business Name</Label>
                                            <Input id="businessName" {...register("businessName")} placeholder="Acme Corp" />
                                            {errors.businessName && <p className="text-red-500 text-sm">{errors.businessName.message}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="industry">Industry</Label>
                                            <Select onValueChange={(val) => setValue("industry", val)} defaultValue={formData.industry}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select industry" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="restaurant">Restaurant / Food</SelectItem>
                                                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                                                    <SelectItem value="services">Professional Services</SelectItem>
                                                    <SelectItem value="healthcare">Healthcare</SelectItem>
                                                    <SelectItem value="home-services">Home Services</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            {errors.industry && <p className="text-red-500 text-sm">{errors.industry.message}</p>}
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between">
                                                <Label>Monthly Marketing Budget</Label>
                                                <span className="text-sm font-bold text-primary">
                                                    {formData.budget >= 5000 ? "$5,000+" : `$${formData.budget}/mo`}
                                                </span>
                                            </div>
                                            <Slider
                                                min={500}
                                                max={5000}
                                                step={500}
                                                value={[formData.budget]}
                                                onValueChange={(vals) => setValue("budget", vals[0])}
                                            />
                                            <div className="flex justify-between text-xs text-muted-foreground">
                                                <span>$500</span>
                                                <span>$5,000+</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Step 4: Contact */}
                                {step === 4 && (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">Full Name</Label>
                                                <Input id="name" {...register("name")} placeholder="John Doe" />
                                                {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Phone (Optional)</Label>
                                                <Input id="phone" {...register("phone")} placeholder="(555) 123-4567" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email Address</Label>
                                            <Input id="email" type="email" {...register("email")} placeholder="john@example.com" />
                                            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button
                        variant="outline"
                        onClick={prevStep}
                        disabled={step === 1}
                        className="w-32"
                    >
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                    </Button>

                    {step < 4 ? (
                        <Button onClick={nextStep} className="w-32 bg-primary">
                            Next <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    ) : (
                        <Button
                            onClick={handleSubmit(onSubmit)}
                            disabled={isSubmitting}
                            className="w-32 bg-primary"
                        >
                            {isSubmitting ? <Loader2 className="animate-spin h-4 w-4" /> : "Submit"}
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    )
}
