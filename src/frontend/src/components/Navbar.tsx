import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { Film, Home, Layers, LogIn, LogOut, Menu, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetCallerUserProfile } from "../hooks/useQueries";

export default function Navbar() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const isAuthenticated = !!identity;
  const { data: userProfile } = useGetCallerUserProfile();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      if (error?.message === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      }
    }
  };

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: "/" });
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/60"
      style={{
        background: "oklch(0.97 0.018 290 / 0.92)",
        backdropFilter: "blur(20px)",
      }}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          to="/"
          data-ocid="nav.home_link"
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-all group-hover:scale-105">
            <Film className="h-5 w-5 text-primary" />
          </div>
          <span className="font-display text-lg font-bold">
            <span className="gold-text">PFI</span>
            <span className="text-foreground/80"> Hub</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            data-ocid="nav.home_link"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link
            to="/department/$department"
            params={{ department: "director" }}
            data-ocid="nav.departments_link"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            <Layers className="h-4 w-4" />
            Departments
          </Link>
          {isAuthenticated && (
            <Link
              to="/my-profile"
              data-ocid="nav.profile_link"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              <User className="h-4 w-4" />
              {userProfile ? userProfile.name.split(" ")[0] : "My Profile"}
            </Link>
          )}
        </div>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <Button
              onClick={handleLogout}
              data-ocid="nav.logout_button"
              variant="outline"
              size="sm"
              className="border-border/60 text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-4 w-4 mr-1.5" />
              Logout
            </Button>
          ) : (
            <Button
              onClick={handleLogin}
              disabled={loginStatus === "logging-in"}
              data-ocid="nav.login_button"
              size="sm"
              className="gold-gradient text-primary-foreground hover:opacity-90 font-semibold"
            >
              <LogIn className="h-4 w-4 mr-1.5" />
              {loginStatus === "logging-in" ? "Signing in..." : "Login"}
            </Button>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/40"
            style={{ background: "oklch(0.96 0.018 290 / 0.97)" }}
          >
            <div className="container mx-auto flex flex-col gap-1 px-4 py-4">
              <Link
                to="/"
                data-ocid="nav.home_link"
                className="flex items-center gap-2 text-sm py-3 px-3 rounded-lg hover:bg-card transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <Home className="h-4 w-4" /> Home
              </Link>
              <Link
                to="/department/$department"
                params={{ department: "director" }}
                data-ocid="nav.departments_link"
                className="flex items-center gap-2 text-sm py-3 px-3 rounded-lg hover:bg-card transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <Layers className="h-4 w-4" /> Departments
              </Link>
              {isAuthenticated && (
                <Link
                  to="/my-profile"
                  data-ocid="nav.profile_link"
                  className="flex items-center gap-2 text-sm py-3 px-3 rounded-lg hover:bg-card transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  <User className="h-4 w-4" /> My Profile
                </Link>
              )}
              <div className="pt-2 border-t border-border/30 mt-1">
                {isAuthenticated ? (
                  <Button
                    onClick={() => {
                      handleLogout();
                      setMobileOpen(false);
                    }}
                    data-ocid="nav.logout_button"
                    variant="outline"
                    className="w-full"
                  >
                    <LogOut className="h-4 w-4 mr-2" /> Logout
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      handleLogin();
                      setMobileOpen(false);
                    }}
                    disabled={loginStatus === "logging-in"}
                    data-ocid="nav.login_button"
                    className="w-full gold-gradient text-primary-foreground"
                  >
                    <LogIn className="h-4 w-4 mr-2" />
                    {loginStatus === "logging-in" ? "Signing in..." : "Login"}
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
