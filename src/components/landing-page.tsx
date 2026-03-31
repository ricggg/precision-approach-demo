"use client";

import { motion } from "framer-motion";
import {
  Dumbbell,
  Salad,
  Trophy,
  Star,
  MapPin,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const services = [
  {
    icon: Dumbbell,
    title: "1-on-1 Training",
    tagline: "Results: Any time, any place",
    description:
      "Private in-person or remote coaching tailored to your goals. Work with a dedicated PA coach to get the precise programming you need.",
  },
  {
    icon: Salad,
    title: "Custom Nutrition",
    tagline: "Programs that fit your lifestyle, not erase it",
    description:
      "Flexible meal plans, supplement coaching, and dietary guidance that transitions your habits — without changing who you are.",
  },
  {
    icon: Trophy,
    title: "Competition Prep",
    tagline: "By competitors, for competitors",
    description:
      "Nationally tested coaches guiding you through peak week protocols, posing, and the path to winning at every level.",
  },
];

const testimonials = [
  {
    quote:
      "The nutrition tips, guidelines, and recipes have really helped me reaching my fitness goals. My trainer showed me how I can eat delicious food that keeps me satiated while still reaching my overall fitness goal!",
    name: "PA Client",
    detail: "Nutrition Program",
  },
  {
    quote:
      "Precision Approach completely changed my approach to training. The personalized programming made all the difference — I finally stopped guessing and started seeing real results.",
    name: "PA Athlete",
    detail: "Training Program",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--color-pa-black)] text-[var(--color-pa-white)]">
      {/* Top Banner */}
      <div className="bg-[var(--color-pa-red)] text-center py-2.5 px-4">
        <p className="text-sm font-semibold tracking-wide">
          Let us review your current program for{" "}
          <span className="underline underline-offset-2">FREE</span> — Discount
          on ANY service purchased!
        </p>
      </div>

      {/* Navigation */}
      <nav className="border-b border-white/10 bg-[var(--color-pa-black)]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight">
            PRECISION{" "}
            <span className="text-[var(--color-pa-red)]">APPROACH</span>
          </span>
          <a
            href="#start"
            className="bg-[var(--color-pa-red)] hover:bg-[var(--color-pa-red-dark)] text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors duration-200"
          >
            Start Today
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.04]"
            style={{
              background:
                "radial-gradient(circle, var(--color-pa-red) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.04, 0.08, 0.04],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut" as const,
            }}
          />
          <motion.div
            className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-[0.03]"
            style={{
              background:
                "radial-gradient(circle, var(--color-pa-red) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.03, 0.06, 0.03],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut" as const,
              delay: 2,
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32 lg:py-40 relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Eyebrow */}
            <motion.div
              variants={fadeInUp}
              custom={0}
              className="inline-flex items-center gap-2 bg-[var(--color-pa-red)]/10 border border-[var(--color-pa-red)]/20 rounded-full px-4 py-1.5 mb-6"
            >
              <MapPin className="w-3.5 h-3.5 text-[var(--color-pa-red)]" />
              <span className="text-xs font-medium text-[var(--color-pa-muted)] tracking-wide uppercase">
                San Diego, CA — In-Person & Online
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={fadeInUp}
              custom={1}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]"
            >
              FITNESS, MEET{" "}
              <span className="relative inline-block">
                <span className="text-[var(--color-pa-red)]">PRECISION</span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-1 bg-[var(--color-pa-red)] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" as const }}
                />
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              custom={2}
              className="mt-6 text-base sm:text-lg text-[var(--color-pa-muted)] max-w-xl mx-auto leading-relaxed"
            >
              Top tier coaching, customized programming, and personalized
              service — built to achieve{" "}
              <span className="text-white font-semibold">your</span> fitness
              goals.
            </motion.p>

            {/* CTA */}
            <motion.div variants={fadeInUp} custom={3} className="mt-10">
              <a
                href="#start"
                className="group inline-flex items-center gap-2 bg-[var(--color-pa-red)] hover:bg-[var(--color-pa-red-dark)] text-white font-bold text-base px-8 py-4 rounded-lg transition-all duration-200 shadow-lg shadow-[var(--color-pa-red)]/20 hover:shadow-[var(--color-pa-red)]/30"
              >
                Start Your Transformation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Trust line */}
            <motion.p
              variants={fadeInUp}
              custom={4}
              className="mt-6 text-xs text-[var(--color-pa-muted)]/60 tracking-wide"
            >
              Trusted by 500+ athletes · Free program review included
            </motion.p>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="flex justify-center mt-16"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" as const }}
          >
            <ChevronDown className="w-5 h-5 text-[var(--color-pa-muted)]/40" />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="border-t border-white/5 bg-[var(--color-pa-dark)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeInUp}
              custom={0}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-pa-red)] mb-3"
            >
              What We Offer
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            >
              Three Pillars of Results
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  custom={index}
                  className="group bg-[var(--color-pa-gray)] border border-white/5 rounded-xl p-8 hover:border-[var(--color-pa-red)]/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-[var(--color-pa-red)]/10 flex items-center justify-center mb-5 group-hover:bg-[var(--color-pa-red)]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[var(--color-pa-red)]" />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{service.title}</h3>
                  <p className="text-[var(--color-pa-red)] text-sm font-medium mb-3">
                    {service.tagline}
                  </p>
                  <p className="text-[var(--color-pa-muted)] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
          <motion.div
            className="text-center mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeInUp}
              custom={0}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-pa-red)] mb-3"
            >
              Testimonials
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            >
              What Our Clients Say
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                custom={index}
                className="bg-[var(--color-pa-gray)] border border-white/5 rounded-xl p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[var(--color-pa-red)] text-[var(--color-pa-red)]"
                    />
                  ))}
                </div>
                <p className="text-[var(--color-pa-muted)] text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="border-t border-white/5 pt-4">
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-[var(--color-pa-muted)]">
                    {testimonial.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section
        id="start"
        className="border-t border-white/5 bg-[var(--color-pa-dark)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeInUp}
              custom={0}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            >
              Ready to Start?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={1}
              className="mt-4 text-[var(--color-pa-muted)] text-base max-w-md mx-auto"
            >
              Get a free program review and see how Precision Approach can
              transform your results.
            </motion.p>

            {/* Contact Form */}
            <motion.form
              variants={fadeInUp}
              custom={2}
              className="mt-10 max-w-sm mx-auto space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-[var(--color-pa-gray)] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-[var(--color-pa-muted)]/50 focus:outline-none focus:border-[var(--color-pa-red)]/50 transition-colors"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-[var(--color-pa-gray)] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-[var(--color-pa-muted)]/50 focus:outline-none focus:border-[var(--color-pa-red)]/50 transition-colors"
              />
              <select
                className="w-full bg-[var(--color-pa-gray)] border border-white/10 rounded-lg px-4 py-3 text-sm text-[var(--color-pa-muted)] focus:outline-none focus:border-[var(--color-pa-red)]/50 transition-colors"
                defaultValue=""
              >
                <option value="" disabled>
                  I&apos;m interested in...
                </option>
                <option value="training">1-on-1 Training</option>
                <option value="nutrition">Nutrition Coaching</option>
                <option value="competition">Competition Prep</option>
                <option value="consultation">Phone Consultation</option>
              </select>
              <button
                type="submit"
                className="w-full bg-[var(--color-pa-red)] hover:bg-[var(--color-pa-red-dark)] text-white font-bold text-sm py-4 rounded-lg transition-colors duration-200 shadow-lg shadow-[var(--color-pa-red)]/20"
              >
                Get My Free Review →
              </button>
            </motion.form>

            <motion.p
              variants={fadeInUp}
              custom={3}
              className="mt-4 text-xs text-[var(--color-pa-muted)]/50"
            >
              No commitment required. We&apos;ll reach out within 24 hours.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[var(--color-pa-black)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-lg font-extrabold tracking-tight">
              PRECISION{" "}
              <span className="text-[var(--color-pa-red)]">APPROACH</span>
            </span>
            <div className="flex items-center gap-2 text-sm text-[var(--color-pa-muted)]">
              <MapPin className="w-3.5 h-3.5" />
              <span>San Diego, CA</span>
            </div>
            <p className="text-xs text-[var(--color-pa-muted)]/50">
              © 2026 Precision Approach. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}