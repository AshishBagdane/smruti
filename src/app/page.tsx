"use client";

import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  Bell,
  Zap,
  Clock,
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  Target,
  Brain,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  // Cursor follower
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Custom Cursor */}
      <motion.div
        className="fixed w-8 h-8 rounded-full border-2 border-electric pointer-events-none z-50 hidden md:block"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
        }}
      />

      <main className="min-h-screen overflow-hidden">
        {/* Hero Section - Full Viewport with Dramatic Typography */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            <motion.div
              style={{ y: y1 }}
              className="absolute top-1/4 -left-20 w-96 h-96 bg-electric/5 dark:bg-electric/10 rounded-full blur-3xl"
            />
            <motion.div
              style={{ y: y2 }}
              className="absolute bottom-1/4 -right-20 w-96 h-96 bg-electric/5 dark:bg-electric/10 rounded-full blur-3xl"
            />
          </div>

          <div className="container-app relative z-10 pt-32 pb-20">
            <motion.div
              style={{ opacity, scale }}
              className="max-w-7xl mx-auto"
            >
              {/* Hero Content - Ultra Bold Typography */}
              <div className="text-center px-4 mt-20">
                {/* Animated Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center gap-2 mb-8"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-electric" />
                  </motion.div>
                  <span className="text-sm tracking-wider uppercase text-muted-foreground">
                    Chrome Extension
                  </span>
                </motion.div>

                {/* Main Headline - Elegant & Refined */}
                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.1] mb-8"
                >
                  Stay Focused.
                  <br />
                  <span className="text-muted-foreground font-extralight">
                    Stay Motivated.
                  </span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed font-light"
                >
                  Beautiful reminders that appear at the perfect moment.
                  Designed with Apple-quality precision.
                </motion.p>

                {/* CTA Buttons - Refined */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn btn-primary px-8 py-4 text-base group relative overflow-hidden"
                  >
                    <span className="relative flex items-center gap-2">
                      Install Extension
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn btn-ghost px-8 py-4 text-base group"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Watch Demo
                  </motion.button>
                </motion.div>

                {/* Trust Indicators */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="flex items-center justify-center gap-6 mt-12 text-xs text-muted-foreground font-light"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-electric" />
                    <span>Free Forever</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-electric" />
                    <span>No Signup</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-electric" />
                    <span>Privacy First</span>
                  </div>
                </motion.div>
              </div>

              {/* Hero Visual - 3D Card with Depth */}
              <motion.div
                initial={{ opacity: 0, y: 60, rotateX: 15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-24 perspective-1000"
              >
                <HeroCard />
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator - Minimal & Elegant */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-[2px] h-12 bg-gradient-to-b from-electric to-transparent"
            />
          </motion.div>
        </section>

        {/* Features Section - Bento Grid Style */}
        <section id="features" className="py-32 md:py-48 relative">
          <div className="container-app">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-3xl mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-6 leading-tight">
                Designed for
                <br />
                <span className="text-muted-foreground font-extralight">
                  Deep Work
                </span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
                Every pixel crafted to enhance focus without overwhelming you.
              </p>
            </motion.div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-6">
              {bentoFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ once: true, margin: "-50px" }}
                  className={feature.gridClass}
                >
                  <BentoCard {...feature} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works - Visual Timeline */}
        <section
          id="how-it-works"
          className="py-32 md:py-48 bg-gradient-to-b from-transparent via-muted/20 to-transparent"
        >
          <div className="container-app">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-24"
            >
              <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
                Simple.
                <br />
                <span className="text-muted-foreground font-extralight">
                  Elegant.
                </span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground font-light">
                Three steps to transform your productivity.
              </p>
            </motion.div>

            <div className="max-w-6xl mx-auto">
              {steps.map((step, index) => (
                <TimelineStep key={step.title} {...step} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA - Bold & Confident */}
        <section
          id="get-started"
          className="py-32 md:py-48 relative overflow-hidden"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric/10 rounded-full blur-3xl"
          />

          <div className="container-app relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-4xl mx-auto"
            >
              <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-6 leading-tight">
                Ready to
                <br />
                <span className="text-muted-foreground font-extralight">
                  Transform?
                </span>
              </h2>

              <p className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl mx-auto font-light">
                Join thousands discovering the power of mindful reminders.
              </p>

              <motion.button
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary px-10 py-5 text-base group"
              >
                <span className="flex items-center gap-3">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
              </motion.button>

              <p className="text-xs text-muted-foreground mt-8 font-light">
                Free forever • No credit card • 2 minute setup
              </p>
            </motion.div>
          </div>
        </section>

        {/* Footer - Minimal */}
        <footer className="border-t border-border/50 py-12 md:py-16">
          <div className="container-app">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-electric" />
                <span className="font-semibold tracking-tight">Focus Flow</span>
              </div>

              <div className="flex gap-8 text-sm text-muted-foreground">
                {["Privacy", "Terms", "Support", "Twitter"].map((link) => (
                  <motion.a
                    key={link}
                    href="#"
                    whileHover={{ y: -2, color: "var(--foreground)" }}
                    transition={{ duration: 0.2 }}
                  >
                    {link}
                  </motion.a>
                ))}
              </div>

              <p className="text-sm text-muted-foreground">
                © 2025 • Built with focus
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

// Hero Card Component with 3D Effect
function HeroCard() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateXValue = (y - centerY) / 20;
    const rotateYValue = (centerX - x) / 20;
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="card-glass max-w-4xl mx-auto p-12 relative overflow-hidden cursor-pointer"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
        <div className="aspect-video bg-gradient-to-br from-background via-muted/50 to-background rounded-2xl flex items-center justify-center relative overflow-hidden">
          {/* Animated reminder preview */}
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-center px-8"
          >
            <motion.div
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Bell className="w-20 h-20 mx-auto mb-6 text-electric dark:drop-shadow-[0_0_20px_rgba(0,217,255,0.5)]" />
            </motion.div>
            <h3 className="text-3xl font-semibold mb-3">Time for a break</h3>
            <p className="text-muted-foreground text-lg">
              You&apos;ve been focused for 90 minutes
            </p>
          </motion.div>

          {/* Ambient glow */}
          <div className="absolute inset-0 bg-gradient-radial from-electric/10 via-transparent to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}

// Bento Card Component
function BentoCard({
  icon: Icon,
  title,
  description,
  highlight,
}: BentoFeature) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="card-interactive h-full min-h-[280px] flex flex-col justify-between group"
    >
      <div>
        <div className="w-14 h-14 rounded-2xl bg-electric/10 dark:bg-electric/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-7 h-7 text-electric" />
        </div>
        <h3 className="text-2xl font-semibold mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
      {highlight && (
        <div className="mt-6 text-sm text-electric font-medium">
          {highlight}
        </div>
      )}
    </motion.div>
  );
}

// Timeline Step Component
function TimelineStep({ title, description, index }: Step & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true, margin: "-100px" }}
      className="flex gap-8 md:gap-12 mb-16 md:mb-24 last:mb-0"
    >
      {/* Number */}
      <div className="flex-shrink-0">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-electric/30 flex items-center justify-center relative">
          <span className="text-2xl md:text-3xl font-bold text-electric">
            {index + 1}
          </span>
          {index < 2 && (
            <div className="absolute top-full left-1/2 w-[2px] h-16 md:h-24 bg-gradient-to-b from-electric/30 to-transparent" />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 pt-2">
        <h3 className="text-2xl md:text-3xl font-normal tracking-tight mb-4">
          {title}
        </h3>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl font-light">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// Data
type BentoFeature = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  title: string;
  description: string;
  highlight?: string;
  gridClass: string;
};

const bentoFeatures: BentoFeature[] = [
  {
    icon: Target,
    title: "Smart Timing",
    description:
      "Set intervals or specific times. Our intelligent system learns your patterns.",
    highlight: "AI-Powered",
    gridClass: "md:col-span-3",
  },
  {
    icon: Zap,
    title: "Instant Focus",
    description:
      "Beautiful overlays that capture attention without disruption.",
    gridClass: "md:col-span-3",
  },
  {
    icon: Brain,
    title: "Mindful Design",
    description:
      "Every interaction designed to promote calm and intentionality.",
    gridClass: "md:col-span-2",
  },
  {
    icon: Clock,
    title: "Full Control",
    description: "Snooze, dismiss, or complete. You decide what happens next.",
    gridClass: "md:col-span-2",
  },
  {
    icon: Bell,
    title: "Zero Friction",
    description: "Works locally. No accounts, no servers, no tracking.",
    highlight: "Privacy First",
    gridClass: "md:col-span-2",
  },
];

type Step = {
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    title: "Install",
    description:
      "One click to add Focus Flow to Chrome. No signup, no configuration. Just install and you're ready.",
  },
  {
    title: "Customize",
    description:
      "Set reminders that matter to you. Choose timing, messages, and frequencies that match your rhythm.",
  },
  {
    title: "Focus",
    description:
      "Let Focus Flow guide you through your day with beautiful, timely reminders that keep you on track.",
  },
];
