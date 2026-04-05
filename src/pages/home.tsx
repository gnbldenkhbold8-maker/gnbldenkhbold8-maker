import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useMutation, useQuery } from "convex/react";
import { api } from "@convex/api";
import {
  MapPin,
  Bell,
  Target,
  Zap,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Check,
  Calendar,
  Coffee,
  ShoppingBag,
  Dumbbell,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function HomePage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subscribe = useMutation(api.leads.subscribe);
  const leadCount = useQuery(api.leads.getLeadCount);

  const handleSubmit = async (e: React.FormEvent, source: "hero" | "bottom-cta") => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await subscribe({ email, source });
      toast.success(result.message);
      setEmail("");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground scroll-smooth">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary p-1.5 text-primary-foreground">
              <Bell className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">Smart Reminder</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it works</a>
            <a href="#use-cases" className="hover:text-primary transition-colors">Use Cases</a>
            <a href="#testimonials" className="hover:text-primary transition-colors whitespace-nowrap">Testimonials</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
            <Button variant="outline" size="sm" asChild>
              <a href="#cta">Get Early Access</a>
            </Button>
          </nav>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Zap className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="secondary" className="mb-4 px-3 py-1 text-sm font-medium">
                  Coming soon: The future of reminders
                </Badge>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="max-w-4xl text-balance text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
              >
                Reminders That Actually <span className="text-primary">Make Sense</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl"
              >
                Stop ignoring time-based alerts. Smart Reminder uses your location and habits to nudge you exactly when you're able to act.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-10 w-full max-w-md"
              >
                <form onSubmit={(e) => handleSubmit(e, "hero")} className="flex flex-col gap-3 sm:flex-row">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 text-base"
                    required
                  />
                  <Button type="submit" size="lg" className="h-12 px-8 font-semibold" disabled={isSubmitting}>
                    {isSubmitting ? "Joining..." : "Get Early Access"}
                  </Button>
                </form>
                <p className="mt-3 text-sm text-muted-foreground">
                  Join <span className="font-semibold text-foreground">{((leadCount ?? 0) + 2500).toLocaleString()}+</span> people on the waitlist
                </p>
              </motion.div>
            </div>

            {/* Hero Illustration Area */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-16 relative flex justify-center"
            >
              <div className="relative w-full max-w-4xl aspect-[16/9] rounded-2xl bg-linear-to-br from-primary/10 via-primary/5 to-background border shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-20">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="border-[0.5px] border-primary/20" />
                  ))}
                </div>
                <div className="relative flex gap-8 md:gap-16">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="h-16 w-16 md:h-24 md:w-24 rounded-2xl bg-background border shadow-lg flex items-center justify-center text-4xl">
                      📍
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Location</span>
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="h-16 w-16 md:h-24 md:w-24 rounded-2xl bg-primary shadow-lg shadow-primary/20 flex items-center justify-center text-4xl">
                      🔔
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Context</span>
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="h-16 w-16 md:h-24 md:w-24 rounded-2xl bg-background border shadow-lg flex items-center justify-center text-4xl">
                      ✅
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">Habits</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-24 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Traditional reminders are broken</h2>
              <p className="mt-4 text-lg text-muted-foreground">Why we built something different.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Clock className="h-8 w-8 text-destructive" />,
                  title: "Ignored Time-Based Alerts",
                  description: "A reminder at 5 PM is useless if you're stuck in traffic or a meeting. You swipe it away and forget."
                },
                {
                  icon: <AlertCircle className="h-8 w-8 text-destructive" />,
                  title: "Lack of Context",
                  description: "Standard apps don't know you're near the grocery store. They only know what time it is."
                },
                {
                  icon: <Bell className="h-8 w-8 text-destructive" />,
                  title: "Notification Fatigue",
                  description: "Too many irrelevant pings lead to 'alarm blindness'. You stop paying attention to your own goals."
                }
              ].map((item, i) => (
                <motion.div key={i} {...fadeIn}>
                  <Card className="h-full border-none shadow-none bg-transparent">
                    <CardHeader>
                      <div className="mb-4">{item.icon}</div>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="mb-4">Features</Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to stay on track</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <MapPin className="h-6 w-6 text-primary" />,
                  title: "Location-Based",
                  description: "Get reminded to buy milk when you're near the store, not when you're on the couch."
                },
                {
                  icon: <Target className="h-6 w-6 text-primary" />,
                  title: "Habit Tracking",
                  description: "Track water, sleep, tasks - all in one place with smart progress monitoring."
                },
                {
                  icon: <Zap className="h-6 w-6 text-primary" />,
                  title: "Smart Triggers",
                  description: "If a task isn't done by a certain time, we'll wait for the next optimal moment to remind you."
                },
                {
                  icon: <CheckCircle className="h-6 w-6 text-primary" />,
                  title: "Custom Conditions",
                  description: "Combine time + place + inactivity for the perfect notification timing."
                }
              ].map((feature, i) => (
                <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.1 }}>
                  <Card className="h-full transition-all hover:shadow-md border-muted/50">
                    <CardHeader>
                      <div className="p-2 w-fit rounded-lg bg-primary/10 mb-2">
                        {feature.icon}
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
              <p className="mt-4 text-lg text-muted-foreground">Three simple steps to better productivity.</p>
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-primary/10 hidden md:block -translate-y-1/2" />
              {[
                {
                  step: "01",
                  title: "Set your context",
                  description: "Define what needs to happen and where or when it should trigger.",
                  icon: <Calendar className="h-6 w-6" />
                },
                {
                  step: "02",
                  title: "Live your life",
                  description: "The app runs silently in the background, monitoring your triggers.",
                  icon: <Coffee className="h-6 w-6" />
                },
                {
                  step: "03",
                  title: "Get notified",
                  description: "Receive a notification only when the conditions are perfectly met.",
                  icon: <Bell className="h-6 w-6" />
                }
              ].map((item, i) => (
                <div key={i} className="relative flex flex-col items-center text-center">
                  <div className="z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section id="use-cases" className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Real-world examples</h2>
              <p className="mt-4 text-lg text-muted-foreground">See how Smart Reminder fits into your day.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  emoji: "🏋️",
                  title: "Near the gym?",
                  description: "Time for your workout reminder. Only triggers when you're actually within 500m of your fitness center.",
                  tag: "Fitness",
                  icon: <Dumbbell className="h-5 w-5" />
                },
                {
                  emoji: "🛒",
                  title: "Left the office?",
                  description: "Don't forget to pick up groceries. Triggers when you leave your workplace geofence after 5 PM.",
                  tag: "Errands",
                  icon: <ShoppingBag className="h-5 w-5" />
                },
                {
                  emoji: "💧",
                  title: "Inactive for 3 hours?",
                  description: "Haven't logged water in a while? Get a gentle nudge to stay hydrated during your work hours.",
                  tag: "Health",
                  icon: <Zap className="h-5 w-5" />
                },
                {
                  emoji: "🌙",
                  title: "Home after 9 PM?",
                  description: "Wind-down routine reminder. Triggers when you arrive home late to help you disconnect.",
                  tag: "Wellness",
                  icon: <Clock className="h-5 w-5" />
                }
              ].map((useCase, i) => (
                <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.1 }}>
                  <div className="flex gap-4 p-6 rounded-2xl border bg-card hover:bg-accent/5 transition-colors">
                    <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                      {useCase.emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg">{useCase.title}</h3>
                        <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{useCase.tag}</Badge>
                      </div>
                      <p className="text-muted-foreground">{useCase.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Loved by Early Testers</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah M.",
                  role: "Busy Mom",
                  initials: "SM",
                  color: "bg-pink-500",
                  quote: "I finally stopped forgetting groceries! The location trigger when I'm near the store is a game-changer."
                },
                {
                  name: "James K.",
                  role: "Fitness Coach",
                  initials: "JK",
                  color: "bg-blue-500",
                  quote: "The habit tracking combined with smart reminders keeps me and my clients on track. Way better than basic reminder apps."
                },
                {
                  name: "Priya R.",
                  role: "Product Manager",
                  initials: "PR",
                  color: "bg-purple-500",
                  quote: "I set conditions like 'remind me to review PRs when I'm at my desk after 10am' — it just works."
                }
              ].map((testimonial, i) => (
                <motion.div key={i} {...fadeIn} transition={{ delay: i * 0.1 }}>
                  <Card className="h-full border-none shadow-sm">
                    <CardContent className="pt-6">
                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                      <div className="flex items-center gap-3">
                        <div className={cn("h-10 w-10 rounded-full flex items-center justify-center text-white font-bold", testimonial.color)}>
                          {testimonial.initials}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{testimonial.name}</p>
                          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {[
                  {
                    q: "Is Smart Reminder free?",
                    a: "Yes! Smart Reminder will be completely free during our beta period. We'll introduce a Pro plan with advanced features later, but the core features will always be free."
                  },
                  {
                    q: "How does location tracking work?",
                    a: "We use your device's GPS to detect when you're near specific locations you've set. All location data stays on your device — we never store or sell your location history."
                  },
                  {
                    q: "Will it drain my battery?",
                    a: "Nope! We use smart geofencing technology that's incredibly battery-efficient. Most users report less than 2% additional battery usage per day."
                  },
                  {
                    q: "What platforms do you support?",
                    a: "We're launching first on iOS and Android. A web dashboard for managing your reminders is coming shortly after."
                  },
                  {
                    q: "Can I share reminders with family?",
                    a: "Yes! Our shared reminders feature lets you assign location-based reminders to family members. Perfect for household tasks."
                  },
                  {
                    q: "How is this different from Apple/Google Reminders?",
                    a: "While built-in reminders offer basic location triggers, Smart Reminder combines location + habits + custom conditions + inactivity detection for truly intelligent reminders that understand your routine."
                  }
                ].map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger className="text-left font-medium">{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple Pricing</h2>
              <p className="mt-4 text-lg text-muted-foreground">Start free, upgrade when you need more</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Card */}
              <motion.div {...fadeIn}>
                <Card className="h-full border-2 relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary">Current</Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl">Free (Beta)</CardTitle>
                    <div className="mt-4 flex items-baseline">
                      <span className="text-4xl font-bold">$0</span>
                      <span className="text-muted-foreground ml-1">/month</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4 mb-8">
                      {[
                        "Up to 10 location reminders",
                        "Basic habit tracking (3 habits)",
                        "Smart triggers",
                        "Community support"
                      ].map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full" variant="outline" asChild>
                      <a href="#cta">Join Beta — It's Free</a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Pro Card */}
              <motion.div {...fadeIn} transition={{ delay: 0.1 }}>
                <Card className="h-full border-2 border-primary relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">Coming Soon</Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl">Pro</CardTitle>
                    <div className="mt-4 flex items-baseline">
                      <span className="text-4xl font-bold">$4.99</span>
                      <span className="text-muted-foreground ml-1">/month</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4 mb-8">
                      {[
                        "Unlimited location reminders",
                        "Unlimited habit tracking",
                        "Advanced conditions & automations",
                        "Family sharing (up to 5)",
                        "Priority support",
                        "Custom integrations"
                      ].map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm font-medium">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full shadow-lg" asChild>
                      <a href="#cta">Get Notified</a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section id="cta" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary opacity-[0.03]" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <Card className="max-w-4xl mx-auto border-none shadow-2xl bg-primary text-primary-foreground overflow-hidden">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-64 w-64 rounded-full bg-black/10 blur-3xl" />
              
              <CardContent className="p-8 md:p-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Be the first to try Smart Reminder</h2>
                <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
                  Join our exclusive beta program and help us shape the future of context-aware productivity.
                </p>
                
                <form onSubmit={(e) => handleSubmit(e, "bottom-cta")} className="flex flex-col gap-3 sm:flex-row max-w-md mx-auto">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-white text-black border-transparent focus-visible:ring-white/20"
                    required
                  />
                  <Button type="submit" size="lg" variant="secondary" className="h-12 px-8 font-semibold" disabled={isSubmitting}>
                    {isSubmitting ? "Joining..." : "Get Early Access"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
                
                <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-primary-foreground/70">
                  <div className="flex items-center gap-1.5">
                    <Check className="h-4 w-4" />
                    <span>Free during beta</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="h-4 w-4" />
                    <span>No spam</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="h-4 w-4" />
                    <span>Unsubscribe anytime</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary p-1 text-primary-foreground">
                <Bell className="h-4 w-4" />
              </div>
              <span className="font-bold tracking-tight">Smart Reminder</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Built with ❤️ by the Smart Reminder Team
            </p>
            <p className="text-sm text-muted-foreground">
              © 2024 Smart Reminder Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
