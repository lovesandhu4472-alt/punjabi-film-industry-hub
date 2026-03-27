import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Award, Film, Sparkles, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Department } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetAllProfiles } from "../hooks/useQueries";
import {
  ALL_DEPARTMENTS,
  DEPT_COLORS,
  DEPT_DESCRIPTIONS,
  DEPT_ICONS,
  DEPT_ICON_COLORS,
  DEPT_LABELS,
} from "../lib/departments";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const stats = [
  { icon: Film, label: "Departments", value: "15" },
  { icon: Users, label: "Professionals", value: "100+" },
  { icon: Star, label: "Projects Listed", value: "500+" },
  { icon: Award, label: "Years of Cinema", value: "50+" },
];

function SparkleParticle({
  delay,
  x,
  y,
}: { delay: number; x: number; y: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0, 1, 0.8, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay: 3,
        ease: "easeInOut",
      }}
    >
      <Sparkles className="h-4 w-4 text-primary" />
    </motion.div>
  );
}

export default function HomePage() {
  const { data: allProfiles } = useGetAllProfiles();
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [sparkles] = useState(() =>
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      x: 5 + ((i * 73) % 90),
      y: 5 + ((i * 47) % 90),
      delay: i * 0.4,
    })),
  );

  const deptCounts: Partial<Record<Department, number>> = {};
  if (allProfiles) {
    for (const p of allProfiles) {
      deptCounts[p.department] = (deptCounts[p.department] ?? 0) + 1;
    }
  }

  return (
    <main>
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "100vh" }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-background.dim_1920x1080.jpg')",
          }}
        />

        {/* Cinematic dark overlay */}
        <div className="hero-overlay absolute inset-0" />

        {/* Side vignettes */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, oklch(0.93 0.02 285 / 0.5) 0%, transparent 30%, transparent 70%, oklch(0.93 0.02 285 / 0.5) 100%)",
          }}
        />

        {/* Sparkle particles */}
        <div className="absolute inset-0 overflow-hidden">
          {sparkles.map((s) => (
            <SparkleParticle key={s.id} delay={s.delay} x={s.x} y={s.y} />
          ))}
        </div>

        {/* Floating gold orb */}
        <motion.div
          className="absolute top-1/4 left-16 h-64 w-64 rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.76 0.19 78 / 0.08) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-16 h-80 w-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.27 330 / 0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Hero Content */}
        <div
          className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center"
          style={{ paddingTop: "18vh", paddingBottom: "12vh" }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium mb-8"
            style={{ backdropFilter: "blur(10px)" }}
          >
            <Film className="h-3.5 w-3.5" />
            Punjab's Premier Film Industry Network
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="font-display font-bold leading-none mb-4 max-w-5xl"
            style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
          >
            <span className="gold-text">PUNJABI FILM</span>
            <br />
            <span className="text-foreground">INDUSTRY HUB</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-xl md:text-2xl mb-4 font-display italic"
            style={{ color: "oklch(0.76 0.19 78 / 0.9)" }}
          >
            ਪੰਜਾਬੀ ਫਿਲਮ ਇੰਡਸਟਰੀ
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-base md:text-lg text-muted-foreground max-w-2xl mb-12 leading-relaxed"
          >
            Connect with directors, actors, producers, and every creative
            professional powering Punjabi cinema. Showcase your talent. Get
            discovered.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              onClick={() =>
                navigate({ to: identity ? "/profile/edit" : "/login" })
              }
              data-ocid="hero.primary_button"
              className="gold-gradient text-primary-foreground hover:opacity-90 px-10 py-6 text-base font-bold tracking-wide"
              style={{ boxShadow: "0 0 30px oklch(0.76 0.19 78 / 0.35)" }}
            >
              {identity ? "Update Portfolio" : "Join Now"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className="border-foreground/30 px-10 py-6 text-base hover:border-primary/60 hover:text-primary"
              style={{
                backdropFilter: "blur(10px)",
                background: "oklch(0.93 0.025 285 / 0.6)",
              }}
              onClick={() =>
                document
                  .getElementById("departments")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Departments
            </Button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          >
            <span className="text-xs text-muted-foreground tracking-widest uppercase">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              className="h-5 w-0.5 rounded-full"
              style={{ background: "oklch(0.76 0.19 78 / 0.5)" }}
            />
          </motion.div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section
        className="border-y border-border/40"
        style={{ background: "oklch(0.94 0.02 285)" }}
      >
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center gap-2"
              >
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center mb-1"
                  style={{
                    background: "oklch(0.76 0.19 78 / 0.1)",
                    border: "1px solid oklch(0.76 0.19 78 / 0.2)",
                  }}
                >
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="font-display text-4xl font-bold gold-text">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DEPARTMENTS SECTION ===== */}
      <section id="departments" className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            15 Departments
          </span>
          <h2
            className="font-display font-bold mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            <span className="text-foreground">Explore the</span>{" "}
            <span className="gold-text">Industry</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every role that brings a Punjabi film to life — all in one place.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
        >
          {ALL_DEPARTMENTS.map((dept, idx) => {
            const Icon = DEPT_ICONS[dept];
            const count = deptCounts[dept] ?? 0;
            return (
              <motion.div key={dept} variants={cardVariants}>
                <Link
                  to="/department/$department"
                  params={{ department: dept }}
                  data-ocid={`department.item.${idx + 1}`}
                  className={`
                    block rounded-xl border bg-gradient-to-b ${DEPT_COLORS[dept]}
                    p-5 h-full dept-card-glow group cursor-pointer
                  `}
                  style={{ borderColor: "oklch(0.22 0.035 15)" }}
                >
                  <div className="flex flex-col h-full">
                    <div
                      className={`h-12 w-12 rounded-xl flex items-center justify-center mb-4 bg-background/40 ${DEPT_ICON_COLORS[dept]} transition-transform group-hover:scale-110`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      className={`font-display font-bold text-base mb-1.5 transition-colors ${DEPT_ICON_COLORS[dept]}`}
                    >
                      {DEPT_LABELS[dept]}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                      {DEPT_DESCRIPTIONS[dept]}
                    </p>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
                      <span className="text-xs text-muted-foreground">
                        {count} {count === 1 ? "profile" : "profiles"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section
        className="border-y border-border/30 py-24"
        style={{ background: "oklch(0.94 0.02 285)" }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2
              className="font-display font-bold mb-4"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              How It <span className="gold-text">Works</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Join Punjab's most comprehensive film industry network in 3 simple
              steps
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Create Your Account",
                desc: "Sign in securely with Internet Identity — no passwords, maximum security.",
                color: "text-primary",
              },
              {
                step: "02",
                title: "Build Your Portfolio",
                desc: "Add your experience, skills, showreel, and previous Punjabi film work.",
                color: "text-accent",
              },
              {
                step: "03",
                title: "Get Discovered",
                desc: "Directors, producers, and casting agents browse by department to find talent like you.",
                color: "text-emerald-400",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative p-6 rounded-2xl border border-border/40 bg-card/50"
              >
                <div
                  className={`font-display text-5xl font-bold opacity-20 mb-4 ${item.color}`}
                >
                  {item.step}
                </div>
                <h3
                  className={`font-display font-bold text-lg mb-2 ${item.color}`}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-primary/25 p-12 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.93 0.04 280 / 0.7), oklch(0.95 0.02 290) 50%, oklch(0.93 0.04 320 / 0.5))",
            boxShadow: "0 0 80px oklch(0.76 0.19 78 / 0.1)",
          }}
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4"
            style={{
              background:
                "linear-gradient(to right, transparent, oklch(0.76 0.19 78 / 0.5), transparent)",
            }}
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            className="absolute top-8 right-8 opacity-20"
          >
            <Film className="h-16 w-16 text-primary" />
          </motion.div>
          <h2
            className="font-display font-bold mb-4 max-w-lg mx-auto"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            Ready to Join the{" "}
            <span className="gold-text">Punjabi Film Industry?</span>
          </h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto text-lg">
            Create your professional portfolio and connect with filmmakers
            across Punjab. Get discovered for your next big project.
          </p>
          <Button
            onClick={() =>
              navigate({ to: identity ? "/profile/edit" : "/login" })
            }
            data-ocid="hero.primary_button"
            className="gold-gradient text-primary-foreground hover:opacity-90 px-12 py-7 text-lg font-bold"
            style={{ boxShadow: "0 0 40px oklch(0.76 0.19 78 / 0.3)" }}
          >
            {identity ? "Update My Portfolio" : "Get Started Free"}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </section>
    </main>
  );
}
