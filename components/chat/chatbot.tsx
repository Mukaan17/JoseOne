"use client"

import { useRef, useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, Bot, User, Loader2, Minimize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useChat as useChatContext } from "@/components/chat/chat-context"
import { useChat } from "@ai-sdk/react"

export function Chatbot() {
    const { isOpen, openChat, closeChat } = useChatContext()
    const scrollRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const [hasInteracted, setHasInteracted] = useState(false)

    const {
        messages,
        input,
        handleInputChange,
        handleSubmit,
        isLoading,
        error,
    } = useChat({
        api: "/api/chat",
        onFinish: () => {
            scrollToBottom()
        },
    })

    const scrollToBottom = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus()
        }
    }, [isOpen])

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (input.trim()) {
            setHasInteracted(true)
            handleSubmit(e)
        }
    }

    const suggestedQuestions = [
        "How does JoseOne work?",
        "What are your pricing plans?",
        "How long until I see results?",
        "Can I get a free audit?",
    ]

    const handleSuggestedQuestion = (question: string) => {
        setHasInteracted(true)
        const fakeEvent = {
            target: { value: question },
        } as React.ChangeEvent<HTMLInputElement>
        handleInputChange(fakeEvent)
        setTimeout(() => {
            const form = document.getElementById("chat-form") as HTMLFormElement
            if (form) {
                form.requestSubmit()
            }
        }, 100)
    }

    return (
        <>
            {/* Chat Toggle Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="fixed bottom-6 right-6 z-50"
                    >
                        <Button
                            onClick={openChat}
                            size="lg"
                            className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-110"
                        >
                            <MessageCircle className="h-6 w-6" />
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] h-[500px] max-h-[calc(100vh-100px)] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-border bg-navy">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                                    <Bot className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground">JoseOne AI</h3>
                                    <p className="text-xs text-muted-foreground">SEO Assistant</p>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                    onClick={closeChat}
                                >
                                    <Minimize2 className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                    onClick={closeChat}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                            <div className="space-y-4">
                                {/* Welcome Message */}
                                {messages.length === 0 && !hasInteracted && (
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-3">
                                            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                                <Bot className="h-4 w-4 text-primary" />
                                            </div>
                                            <div className="bg-muted rounded-2xl rounded-tl-sm p-3 max-w-[85%]">
                                                <p className="text-sm text-foreground">
                                                    Hi there! I&apos;m JoseOne&apos;s AI assistant. I can help you learn about our
                                                    SEO services, pricing, and how we can help your business rank higher
                                                    on Google. What would you like to know?
                                                </p>
                                            </div>
                                        </div>

                                        {/* Suggested Questions */}
                                        <div className="pl-11 space-y-2">
                                            <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {suggestedQuestions.map((question) => (
                                                    <button
                                                        key={question}
                                                        onClick={() => handleSuggestedQuestion(question)}
                                                        className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-left"
                                                    >
                                                        {question}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Chat Messages */}
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex items-start gap-3 ${
                                            message.role === "user" ? "flex-row-reverse" : ""
                                        }`}
                                    >
                                        <div
                                            className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                                                message.role === "user"
                                                    ? "bg-secondary/20"
                                                    : "bg-primary/20"
                                            }`}
                                        >
                                            {message.role === "user" ? (
                                                <User className="h-4 w-4 text-secondary" />
                                            ) : (
                                                <Bot className="h-4 w-4 text-primary" />
                                            )}
                                        </div>
                                        <div
                                            className={`rounded-2xl p-3 max-w-[85%] ${
                                                message.role === "user"
                                                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                                                    : "bg-muted text-foreground rounded-tl-sm"
                                            }`}
                                        >
                                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                        </div>
                                    </div>
                                ))}

                                {/* Loading indicator */}
                                {isLoading && (
                                    <div className="flex items-start gap-3">
                                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                            <Bot className="h-4 w-4 text-primary" />
                                        </div>
                                        <div className="bg-muted rounded-2xl rounded-tl-sm p-3">
                                            <div className="flex items-center gap-2">
                                                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                                <span className="text-sm text-muted-foreground">Thinking...</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Error message */}
                                {error && (
                                    <div className="flex items-start gap-3">
                                        <div className="h-8 w-8 rounded-full bg-destructive/20 flex items-center justify-center shrink-0">
                                            <Bot className="h-4 w-4 text-destructive" />
                                        </div>
                                        <div className="bg-destructive/10 text-destructive rounded-2xl rounded-tl-sm p-3 max-w-[85%]">
                                            <p className="text-sm">
                                                Sorry, something went wrong. Please try again or contact us directly.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>

                        {/* Input Area */}
                        <form
                            id="chat-form"
                            onSubmit={onSubmit}
                            className="p-4 border-t border-border bg-card"
                        >
                            <div className="flex gap-2">
                                <Input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="Ask me anything about SEO..."
                                    value={input}
                                    onChange={handleInputChange}
                                    disabled={isLoading}
                                    className="flex-1 bg-muted border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
                                />
                                <Button
                                    type="submit"
                                    size="icon"
                                    disabled={isLoading || !input.trim()}
                                    className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0"
                                >
                                    <Send className="h-4 w-4" />
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
