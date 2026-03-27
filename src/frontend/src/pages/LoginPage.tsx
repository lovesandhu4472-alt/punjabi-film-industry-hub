import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Film, Loader2, Shield, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const features = [
  {
    icon: Star,
    title: "Showcase Your Work",
    desc: "Upload your portfolio, showreel, and past projects in Punjabi cinema",
  },
  {
    icon: Users,
    title: "Connect with Industry",
    desc: "Network with directors, producers, and all 15 departments",
  },
  {
    icon: Film,
    title: "Get Discovered",
    desc: "Casting directors and producers find talent by department",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    desc: "Powered by Internet Computer's Internet Identity authentication",
  },
];

export default function LoginPage() {
  const { login, loginStatus, isLoginError, identity } = useInternetIdentity();
  const navigate = useNavigate();
  const isLoggingIn = loginStatus === "logging-in";

  useEffect(() => {
    if (identity) {
      navigate({ to: "/" });
    }
  }, [identity, navigate]);

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.85 0.12 280 / 0.35) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium mb-6">
            <Film className="h-3.5 w-3.5" />
            Punjabi Film Industry Hub
          </div>
          <h1
            className="font-display font-bold mb-4 leading-tight"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}
          >
            Your Career
            <br />
            <span className="gold-text">Starts Here</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Join Punjab's premier film industry network. Build your professional
            portfolio and connect with the best in the business.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex gap-3 rounded-xl p-4 border border-border/60"
                style={{ background: "oklch(0.95 0.022 285)" }}
              >
                <feature.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-foreground">
                    {feature.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right side - login card */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex justify-center"
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-border/60 p-8 card-glow"
            style={{
              background: "oklch(0.97 0.018 285)",
              boxShadow: "0 4px 40px oklch(0.75 0.12 280 / 0.18)",
            }}
          >
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl mx-auto mb-6"
              style={{
                background: "oklch(0.72 0.19 78 / 0.12)",
                border: "1px solid oklch(0.72 0.19 78 / 0.35)",
              }}
            >
              <Film className="h-8 w-8 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold text-center mb-2 text-foreground">
              Welcome
            </h2>
            <p className="text-muted-foreground text-center text-sm mb-8">
              Sign in to access your profile and connect with the Punjabi film
              industry
            </p>

            <Button
              onClick={() => login()}
              disabled={isLoggingIn}
              data-ocid="auth.login_button"
              className="w-full gold-gradient text-primary-foreground hover:opacity-90 py-6 text-base font-bold mb-4"
              style={{ boxShadow: "0 0 24px oklch(0.65 0.19 78 / 0.3)" }}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                  Connecting...
                </>
              ) : (
                <>
                  Sign In to Continue <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <Button
              onClick={() => login()}
              disabled={isLoggingIn}
              data-ocid="auth.signup_button"
              variant="outline"
              className="w-full py-5 border-primary/30 text-primary hover:bg-primary/10 mb-4"
            >
              Create New Account
            </Button>

            {isLoginError && (
              <p
                data-ocid="login.error_state"
                className="text-sm text-destructive text-center"
              >
                Login failed. Please try again.
              </p>
            )}

            <p className="text-xs text-muted-foreground text-center mt-4 leading-relaxed">
              Secured by Internet Computer's Internet Identity.
              <br />
              Your privacy is fully protected.
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
