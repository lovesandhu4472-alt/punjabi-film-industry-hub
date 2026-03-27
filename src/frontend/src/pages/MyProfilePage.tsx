import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  ChevronLeft,
  Edit,
  Film,
  Globe2,
  Phone,
  PlayCircle,
  Trash2,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useDeleteProfile, useGetCallerUserProfile } from "../hooks/useQueries";
import { DEPT_ICONS, DEPT_ICON_COLORS, DEPT_LABELS } from "../lib/departments";

function availabilityClass(avail: string) {
  if (avail === "Available") return "availability-available";
  if (avail === "Busy") return "availability-busy";
  return "availability-open";
}

export default function MyProfilePage() {
  const navigate = useNavigate();
  const { identity, isInitializing } = useInternetIdentity();
  const { data: profile, isLoading, isFetched } = useGetCallerUserProfile();
  const deleteProfile = useDeleteProfile();

  if (isInitializing) {
    return (
      <main className="container mx-auto px-4 py-20 flex justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </main>
    );
  }

  if (!identity) {
    return (
      <main className="container mx-auto px-4 py-20 text-center">
        <User className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h2 className="font-display text-2xl font-semibold mb-3">
          Please Log In
        </h2>
        <p className="text-muted-foreground mb-6">
          You need to be logged in to view your profile.
        </p>
        <Button
          onClick={() => navigate({ to: "/login" })}
          data-ocid="myprofile.login.button"
          className="gold-gradient text-primary-foreground"
        >
          Login
        </Button>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main
        data-ocid="myprofile.loading_state"
        className="container mx-auto px-4 py-10"
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex gap-6 mb-8">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-7 w-1/2" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
          </div>
          <div className="grid gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
              <Skeleton key={i} className="h-16 rounded-xl" />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (isFetched && !profile) {
    return (
      <main
        data-ocid="myprofile.empty_state"
        className="container mx-auto px-4 py-20 text-center"
      >
        <div className="inline-flex h-20 w-20 rounded-2xl items-center justify-center bg-card border border-border/50 mb-6 text-muted-foreground">
          <User className="h-10 w-10 opacity-50" />
        </div>
        <h2 className="font-display text-3xl font-bold mb-3">No Profile Yet</h2>
        <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
          You haven't created your portfolio yet. Join the Punjabi Film Industry
          Hub and get discovered!
        </p>
        <Button
          onClick={() => navigate({ to: "/profile/edit" })}
          data-ocid="myprofile.create-profile.button"
          className="gold-gradient text-primary-foreground px-8 py-5 text-base"
        >
          Create Your Portfolio
        </Button>
      </main>
    );
  }

  if (!profile) return null;

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const Icon = DEPT_ICONS[profile.department];
  const iconColor = DEPT_ICON_COLORS[profile.department];

  const handleDelete = async () => {
    try {
      await deleteProfile.mutateAsync();
      toast.success("Profile deleted successfully");
      navigate({ to: "/" });
    } catch {
      toast.error("Failed to delete profile");
    }
  };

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
          data-ocid="myprofile.home.link"
          className="hover:text-primary transition-colors flex items-center gap-1"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Home
        </Link>
        <span>/</span>
        <span className="text-foreground">My Profile</span>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl border border-border/50 p-8 mb-6 card-glow"
        >
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <Avatar className="h-24 w-24 ring-2 ring-primary/30">
              <AvatarImage src={profile.profilePhotoUrl} alt={profile.name} />
              <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-3xl">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-bold gold-text mb-1">
                    {profile.name}
                  </h1>
                  <div className={`flex items-center gap-2 mb-3 ${iconColor}`}>
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">
                      {DEPT_LABELS[profile.department]}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className={availabilityClass(profile.availability)}
                  >
                    {profile.availability}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate({ to: "/profile/edit" })}
                    data-ocid="myprofile.edit.button"
                    className="border-primary/30 text-primary hover:bg-primary/10"
                  >
                    <Edit className="h-4 w-4 mr-1" /> Edit
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        data-ocid="myprofile.delete.button"
                        className="border-destructive/30 text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent
                      data-ocid="myprofile.delete.dialog"
                      className="bg-card border-border/50"
                    >
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Profile?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently delete your portfolio. This
                          action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel data-ocid="myprofile.delete.cancel_button">
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleDelete}
                          data-ocid="myprofile.delete.confirm_button"
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete Profile
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </div>
          </div>

          {profile.bio && (
            <div className="mt-6 pt-6 border-t border-border/30">
              <p className="text-muted-foreground leading-relaxed">
                {profile.bio}
              </p>
            </div>
          )}
        </motion.div>

        {/* Info Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6"
        >
          <div className="bg-card rounded-xl border border-border/50 p-5">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Personal Info
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Age</span>
                <span className="font-medium">{Number(profile.age)} years</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Experience</span>
                <span className="font-medium">
                  {Number(profile.experience)} years
                </span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl border border-border/50 p-5">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              <Phone className="inline h-3.5 w-3.5 mr-1" /> Contact
            </h4>
            <p className="text-sm font-medium">
              {profile.contactNumber || "—"}
            </p>
          </div>

          {profile.languages && (
            <div className="bg-card rounded-xl border border-border/50 p-5">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                <Globe2 className="inline h-3.5 w-3.5 mr-1" /> Languages
              </h4>
              <div className="flex flex-wrap gap-2">
                {profile.languages.split(",").map((lang) => (
                  <Badge
                    key={lang.trim()}
                    variant="secondary"
                    className="text-xs"
                  >
                    {lang.trim()}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {profile.movieTypeInterest && (
            <div className="bg-card rounded-xl border border-border/50 p-5">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Interested In
              </h4>
              <div className="flex flex-wrap gap-2">
                {profile.movieTypeInterest.split(",").map((genre) => (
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
        </motion.div>

        {/* Previous Work */}
        {profile.previousMovies && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-xl border border-border/50 p-5 mb-4"
          >
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              <Film className="inline h-3.5 w-3.5 mr-1" /> Previous Work
            </h4>
            <div className="flex flex-wrap gap-2">
              {profile.previousMovies.split(",").map((movie) => (
                <Badge
                  key={movie.trim()}
                  variant="secondary"
                  className="text-xs"
                >
                  {movie.trim()}
                </Badge>
              ))}
            </div>
          </motion.div>
        )}

        {/* Showreel */}
        {profile.showreelUrl && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-card rounded-xl border border-border/50 p-5"
          >
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Showreel
            </h4>
            <a
              href={profile.showreelUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="myprofile.showreel.button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors text-sm"
            >
              <PlayCircle className="h-4 w-4" />
              Watch Showreel
            </a>
          </motion.div>
        )}

        {/* Availability */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-xl border border-border/50 p-5 mt-4"
        >
          <div className="flex items-center gap-3">
            <Briefcase className="h-4 w-4 text-primary shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">
                Availability Status
              </p>
              <p className="font-medium text-sm">{profile.availability}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
