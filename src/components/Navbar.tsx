"use client";

import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Bell, Menu, X, Github, Download } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Transform navbar background based on scroll
  const navBackground = useTransform(
    scrollY,
    [0, 100],
    ["rgba(10, 10, 10, 0)", "rgba(10, 10, 10, 0.7)"]
  );

  const navBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(16px)"]);

  // Update scroll state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Prevent body scroll when menu is open
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        style={{
          backgroundColor: navBackground,
          backdropFilter: navBlur,
          WebkitBackdropFilter: navBlur,
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "border-b border-border/30" : ""
        }`}
      >
        <div className="container-app">
          <div className="flex justify-between items-center py-4 md:py-6">
            {/* Left: Floating Logo Button */}
            <motion.a
              href="/"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <div className="flex items-center gap-3 px-4 py-3 rounded-full bg-muted/30 dark:bg-muted/10 border border-border/50 backdrop-blur-sm hover:border-electric/50 transition-all duration-300">
                {/* Animated Bell Icon */}
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 4,
                    ease: "easeInOut",
                  }}
                  className="relative"
                >
                  <Bell className="w-5 h-5 text-electric" />
                  {/* Subtle glow */}
                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-electric/30 rounded-full blur-md -z-10"
                  />
                </motion.div>

                <span className="font-medium text-sm tracking-tight">
                  Focus Flow
                </span>
              </div>
            </motion.a>

            {/* Right: Action Cluster */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2"
            >
              {/* GitHub Button (Desktop) */}
              <motion.a
                href="https://github.com/yourusername/focus-flow"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full bg-muted/30 dark:bg-muted/10 border border-border/50 backdrop-blur-sm hover:border-electric/50 transition-all duration-300 text-sm font-light"
              >
                <Github className="w-4 h-4" />
                <span className="hidden lg:inline">Star on GitHub</span>
              </motion.a>

              {/* Install Extension Button (Desktop) */}
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex items-center gap-2 btn btn-primary px-5 py-2.5 text-sm"
              >
                <Download className="w-4 h-4" />
                Install
              </motion.button>

              {/* Hamburger Menu Button */}
              <motion.button
                onClick={toggleMenu}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-11 h-11 rounded-full bg-muted/30 dark:bg-muted/10 border border-border/50 backdrop-blur-sm hover:border-electric/50 transition-all duration-300"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-background z-40"
            onClick={toggleMenu}
          >
            {/* Menu Content */}
            <div
              className="h-full flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Spacer for navbar */}
              <div className="h-20 md:h-24" />

              {/* Main Menu Content - Centered */}
              <div className="flex-1 flex items-center justify-center px-8">
                <div className="w-full max-w-2xl">
                  {/* Navigation Links */}
                  <nav className="space-y-2 mb-16">
                    {navLinks.map((link, index) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.1 + index * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onClick={toggleMenu}
                        whileHover={{ x: 10 }}
                        className="block group"
                      >
                        <div className="flex items-center justify-between py-4 border-b border-border/30">
                          <span className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-electric transition-colors">
                            {link.label}
                          </span>
                          <motion.span
                            className="text-electric opacity-0 group-hover:opacity-100 transition-opacity"
                            initial={{ x: -10 }}
                            whileHover={{ x: 0 }}
                          >
                            →
                          </motion.span>
                        </div>
                      </motion.a>
                    ))}
                  </nav>

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4"
                  >
                    {/* GitHub Button */}
                    <motion.a
                      href="https://github.com/yourusername/focus-flow"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-muted/30 dark:bg-muted/10 border border-border/50 backdrop-blur-sm hover:border-electric/50 transition-all duration-300 text-base font-light"
                    >
                      <Github className="w-5 h-5" />
                      Star on GitHub
                    </motion.a>

                    {/* Install Button */}
                    <motion.button
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn btn-primary px-8 py-4 text-base flex items-center justify-center gap-3"
                    >
                      <Download className="w-5 h-5" />
                      Install Extension
                    </motion.button>
                  </motion.div>

                  {/* Footer Info */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-16 pt-8 border-t border-border/30"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm text-muted-foreground font-light">
                      <div className="flex flex-wrap gap-6">
                        <a
                          href="#"
                          className="hover:text-foreground transition-colors"
                        >
                          Privacy
                        </a>
                        <a
                          href="#"
                          className="hover:text-foreground transition-colors"
                        >
                          Terms
                        </a>
                        <a
                          href="#"
                          className="hover:text-foreground transition-colors"
                        >
                          Support
                        </a>
                        <a
                          href="#"
                          className="hover:text-foreground transition-colors"
                        >
                          Twitter
                        </a>
                      </div>
                      <p className="text-xs">
                        Free • Open Source • Privacy First
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Navigation links data
const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Documentation", href: "#docs" },
];
