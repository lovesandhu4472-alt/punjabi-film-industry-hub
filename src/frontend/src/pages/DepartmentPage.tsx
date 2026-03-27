import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  Briefcase,
  ChevronLeft,
  Film,
  Globe2,
  Phone,
  PlayCircle,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Profile } from "../backend";
import type { Department } from "../backend";
import ProfileCard from "../components/ProfileCard";
import { useGetProfilesByDepartment } from "../hooks/useQueries";
import {
  DEPT_DESCRIPTIONS,
  DEPT_ICONS,
  DEPT_ICON_COLORS,
  DEPT_LABELS,
} from "../lib/departments";

function availabilityClass(avail: string) {
  if (avail === "Available") return "availability-available";
  if (avail === "Busy") return "availability-busy";
  return "availability-open";
}

export default function DepartmentPage() {
  const { department } = useParams({ from: "/department/$department" });
  const dept = department as Department;
  const { data: profiles, isLoading } = useGetProfilesByDepartment(dept);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);

  const Icon = DEPT_ICONS[dept] ?? Film;
  const label = DEPT_LABELS[dept] ?? department;
  const description = DEPT_DESCRIPTIONS[dept] ?? "";
  const iconColor = DEPT_ICON_COLORS[dept] ?? "text-primary";

  const initials = selectedProfile
    ? selectedProfile.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "";

  return (
    <main className="container mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
      >
        <Link
          to="/"
          data-ocid="dept.home.link"
          className="hover:text-primary transition-colors flex items-center gap-1"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Home
        </Link>
        <span>/</span>
        <span className="text-foreground">{label}</span>
      </motion.div>

      {/* Department Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex items-center gap-4 mb-4">
          <div
            className={`h-14 w-14 rounded-xl flex items-center justify-center bg-card border border-border/50 ${iconColor}`}
          >
            <Icon className="h-7 w-7" />
          </div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              <span className="gold-text">{label}</span>
            </h1>
            <p className="text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>
            {isLoading
              ? "Loading..."
              : `${profiles?.length ?? 0} professionals`}
          </span>
        </div>
      </motion.div>

      {/* Loading State */}
      {isLoading && (
        <div
          data-ocid="dept.loading_state"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
            <div key={i} className="bg-card rounded-xl p-5">
              <div className="flex gap-4">
                <Skeleton className="h-16 w-16 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && (!profiles || profiles.length === 0) && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          data-ocid="dept.empty_state"
          className="text-center py-20"
        >
          <div
            className={`inline-flex h-20 w-20 rounded-2xl items-center justify-center bg-card border border-border/50 mb-6 ${iconColor}`}
          >
            <Icon className="h-10 w-10 opacity-60" />
          </div>
          <h3 className="font-display text-2xl font-semibold mb-3">
            No profiles yet
          </h3>
          <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
            Be the first {label} to join the Punjabi Film Industry Hub. Create
            your portfolio today!
          </p>
          <Link
            to="/profile/edit"
            data-ocid="dept.create-profile.button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gold-gradient text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Create Your Profile
          </Link>
        </motion.div>
      )}

      {/* Profiles Grid */}
      {!isLoading && profiles && profiles.length > 0 && (
        <div
          data-ocid="dept.list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {profiles.map((profile, index) => (
            <ProfileCard
              key={`${profile.name}-${index}`}
              profile={profile}
              index={index}
              onClick={() => setSelectedProfile(profile)}
              ocid={`dept.item.${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Profile Detail Sheet */}
      <Sheet
        open={!!selectedProfile}
        onOpenChange={(open) => !open && setSelectedProfile(null)}
      >
        <SheetContent
          side="right"
          data-ocid="dept.profile.sheet"
          className="w-full sm:max-w-lg overflow-y-auto bg-card border-border/50"
        >
          {selectedProfile && (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProfile.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <SheetHeader className="mb-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-20 w-20 ring-2 ring-primary/30">
                      <AvatarImage
                        src={selectedProfile.profilePhotoUrl}
                        alt={selectedProfile.name}
                      />
                      <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-2xl">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <SheetTitle className="font-display text-2xl gold-text">
                        {selectedProfile.name}
                      </SheetTitle>
                      <p className="text-muted-foreground">
                        {DEPT_LABELS[selectedProfile.department]}
                      </p>
                      <Badge
                        variant="outline"
                        className={`mt-2 ${availabilityClass(selectedProfile.availability)}`}
                      >
                        {selectedProfile.availability}
                      </Badge>
                    </div>
                  </div>
                </SheetHeader>

                <div className="space-y-5">
                  {selectedProfile.bio && (
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        About
                      </h4>
                      <p className="text-sm leading-relaxed">
                        {selectedProfile.bio}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-background/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground mb-1">Age</p>
                      <p className="font-semibold">
                        {Number(selectedProfile.age)} years
                      </p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground mb-1">
                        Experience
                      </p>
                      <p className="font-semibold">
                        {Number(selectedProfile.experience)} years
                      </p>
                    </div>
                  </div>

                  {selectedProfile.languages && (
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Languages
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProfile.languages.split(",").map((lang) => (
                          <Badge
                            key={lang.trim()}
                            variant="secondary"
                            className="text-xs"
                          >
                            <Globe2 className="h-3 w-3 mr-1" />
                            {lang.trim()}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProfile.movieTypeInterest && (
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Interested In
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProfile.movieTypeInterest
                          .split(",")
                          .map((genre) => (
                            <Badge
                              key={genre.trim()}
                              variant="outline"
                              className="text-xs border-accent/30 text-accent"
                            >
                              {genre.trim()}
                            </Badge>
                          ))}
                      </div>
                    </div>
                  )}

                  {selectedProfile.previousMovies && (
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        <Film className="inline h-3.5 w-3.5 mr-1" /> Previous
                        Work
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProfile.previousMovies
                          .split(",")
                          .map((movie) => (
                            <Badge
                              key={movie.trim()}
                              variant="secondary"
                              className="text-xs"
                            >
                              {movie.trim()}
                            </Badge>
                          ))}
                      </div>
                    </div>
                  )}

                  {selectedProfile.contactNumber && (
                    <div className="bg-background/50 rounded-lg p-3 flex items-center gap-3">
                      <Phone className="h-4 w-4 text-primary shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">Contact</p>
                        <p className="font-medium text-sm">
                          {selectedProfile.contactNumber}
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedProfile.showreelUrl && (
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Showreel
                      </h4>
                      <a
                        href={selectedProfile.showreelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ocid="dept.profile.showreel.button"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors text-sm"
                      >
                        <PlayCircle className="h-4 w-4" />
                        Watch Showreel
                      </a>
                    </div>
                  )}

                  <div className="bg-background/50 rounded-lg p-3 flex items-center gap-3">
                    <Briefcase className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Availability
                      </p>
                      <p className="font-medium text-sm">
                        {selectedProfile.availability}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </SheetContent>
      </Sheet>
    </main>
  );
}
