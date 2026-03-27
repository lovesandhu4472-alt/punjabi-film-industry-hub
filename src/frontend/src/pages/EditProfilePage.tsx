import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  Camera,
  ChevronLeft,
  Fingerprint,
  Loader2,
  Save,
  Shield,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Department } from "../backend";
import { useFileUpload } from "../hooks/useFileUpload";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useCreateProfile,
  useGetCallerUserProfile,
  useUpdateProfile,
} from "../hooks/useQueries";
import { ALL_DEPARTMENTS, DEPT_LABELS } from "../lib/departments";

const MOVIE_TYPES = [
  "Action",
  "Comedy",
  "Drama",
  "Romantic",
  "Horror",
  "Thriller",
  "Historical",
  "Social",
];
const AVAILABILITY_OPTIONS = ["Available", "Busy", "Open to Offers"];

export default function EditProfilePage() {
  const navigate = useNavigate();
  const { identity, login, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const { data: existingProfile, isLoading: profileLoading } =
    useGetCallerUserProfile();
  const createProfile = useCreateProfile();
  const updateProfile = useUpdateProfile();
  const { uploadFile, uploadProgress, isUploading } = useFileUpload();

  const isEdit = !!existingProfile;

  const [form, setForm] = useState({
    name: existingProfile?.name ?? "",
    age: existingProfile ? String(Number(existingProfile.age)) : "",
    department: (existingProfile?.department ?? "") as Department | "",
    experience: existingProfile
      ? String(Number(existingProfile.experience))
      : "",
    contactNumber: existingProfile?.contactNumber ?? "",
    languages: existingProfile?.languages ?? "",
    movieTypeInterest: existingProfile?.movieTypeInterest
      ? existingProfile.movieTypeInterest
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : ([] as string[]),
    previousMovies: existingProfile?.previousMovies ?? "",
    availability: existingProfile?.availability ?? "Available",
    bio: existingProfile?.bio ?? "",
    profilePhotoUrl: existingProfile?.profilePhotoUrl ?? "",
    showreelUrl: existingProfile?.showreelUrl ?? "",
  });

  const [photoUploading, setPhotoUploading] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const showreelInputRef = useRef<HTMLInputElement>(null);

  // Sync form with loaded profile data
  const [synced, setSynced] = useState(false);
  if (existingProfile && !synced && !profileLoading) {
    setSynced(true);
    setForm({
      name: existingProfile.name,
      age: String(Number(existingProfile.age)),
      department: existingProfile.department,
      experience: String(Number(existingProfile.experience)),
      contactNumber: existingProfile.contactNumber,
      languages: existingProfile.languages,
      movieTypeInterest: existingProfile.movieTypeInterest
        ? existingProfile.movieTypeInterest
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      previousMovies: existingProfile.previousMovies,
      availability: existingProfile.availability,
      bio: existingProfile.bio,
      profilePhotoUrl: existingProfile.profilePhotoUrl,
      showreelUrl: existingProfile.showreelUrl,
    });
  }

  if (isInitializing) {
    return (
      <main className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </main>
    );
  }

  if (!identity) {
    return (
      <main className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-16 relative overflow-hidden">
        {/* Decorative background blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-primary/5 blur-2xl" />
        </div>

        <div className="relative z-10 w-full max-w-lg">
          {/* Step indicator */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-center gap-2 mb-8"
          >
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                1
              </span>
              <span className="text-sm font-medium text-primary">Login</span>
              <span className="text-muted-foreground/50">›</span>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-muted text-muted-foreground text-xs font-bold">
                2
              </span>
              <span className="text-sm text-muted-foreground">
                Create Profile
              </span>
            </div>
          </motion.div>

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="bg-card border border-border/60 rounded-2xl shadow-xl overflow-hidden"
          >
            {/* Gold top bar */}
            <div className="h-1.5 w-full gold-gradient" />

            <div className="p-8 sm:p-10">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                className="flex items-center justify-center mb-6"
              >
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Fingerprint className="w-10 h-10 text-primary" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent border-2 border-card flex items-center justify-center">
                    <Shield className="w-3 h-3 text-accent-foreground" />
                  </span>
                </div>
              </motion.div>

              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-6"
              >
                <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3 leading-tight">
                  <span className="gold-text">Login</span>
                  <span className="text-foreground"> to Create</span>
                  <br />
                  <span className="text-foreground">Your Profile</span>
                </h1>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Connect with Internet Identity to join the{" "}
                  <span className="text-primary font-medium">
                    Punjabi Film Industry Hub
                  </span>
                </p>
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <Button
                  onClick={login}
                  disabled={isLoggingIn}
                  data-ocid="editprofile.login.button"
                  className="w-full gold-gradient text-primary-foreground font-semibold text-base py-6 rounded-xl shadow-lg hover:opacity-90 transition-opacity"
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Fingerprint className="h-5 w-5 mr-2" />
                      Login with Internet Identity
                    </>
                  )}
                </Button>
              </motion.div>

              {/* Info note */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-muted/50 border border-border/40 rounded-xl p-4 flex gap-3 items-start"
              >
                <Shield className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="font-medium text-foreground">
                    Internet Identity
                  </span>{" "}
                  is ICP&apos;s secure, passwordless login — it uses your
                  device&apos;s fingerprint, Face ID, or security key. No
                  password required.
                </p>
              </motion.div>

              {/* Back link */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="text-center mt-6"
              >
                <button
                  type="button"
                  onClick={() => navigate({ to: "/" })}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-2 hover:underline"
                >
                  ← Back to Home
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  const handlePhotoUpload = async (file: File) => {
    setPhotoUploading(true);
    try {
      const url = await uploadFile(file);
      setForm((prev) => ({ ...prev, profilePhotoUrl: url }));
      toast.success("Photo uploaded!");
    } catch {
      toast.error("Photo upload failed");
    } finally {
      setPhotoUploading(false);
    }
  };

  const handleShowreelUpload = async (file: File) => {
    try {
      const url = await uploadFile(file);
      setForm((prev) => ({ ...prev, showreelUrl: url }));
      toast.success("Showreel uploaded!");
    } catch {
      toast.error("Showreel upload failed");
    }
  };

  const toggleMovieType = (type: string) => {
    setForm((prev) => ({
      ...prev,
      movieTypeInterest: prev.movieTypeInterest.includes(type)
        ? prev.movieTypeInterest.filter((t) => t !== type)
        : [...prev.movieTypeInterest, type],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.department || !form.age || !form.experience) {
      toast.error("Please fill in all required fields");
      return;
    }

    const payload = {
      name: form.name,
      age: BigInt(Number(form.age) || 0),
      department: form.department as Department,
      experience: BigInt(Number(form.experience) || 0),
      contactNumber: form.contactNumber,
      languages: form.languages,
      movieTypeInterest: form.movieTypeInterest.join(", "),
      previousMovies: form.previousMovies,
      availability: form.availability,
      bio: form.bio,
      profilePhotoUrl: form.profilePhotoUrl,
      showreelUrl: form.showreelUrl,
    };

    try {
      if (isEdit) {
        await updateProfile.mutateAsync(payload);
        toast.success("Profile updated!");
      } else {
        await createProfile.mutateAsync(payload);
        toast.success("Profile created!");
      }
      navigate({ to: "/my-profile" });
    } catch (err: any) {
      toast.error(err?.message ?? "Something went wrong");
    }
  };

  const isPending = createProfile.isPending || updateProfile.isPending;
  const initials = form.name
    ? form.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <main className="container mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
      >
        <Link
          to="/my-profile"
          data-ocid="editprofile.back.link"
          className="hover:text-primary transition-colors flex items-center gap-1"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> My Profile
        </Link>
        <span>/</span>
        <span className="text-foreground">
          {isEdit ? "Edit Profile" : "Create Profile"}
        </span>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-4xl font-bold mb-2">
            <span className="gold-text">
              {isEdit ? "Edit Your" : "Create Your"}
            </span>
            <span className="text-foreground"> Portfolio</span>
          </h1>
          <p className="text-muted-foreground">
            Showcase your skills and connect with the Punjabi film industry.
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} data-ocid="editprofile.form">
          {/* Photo Upload */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-card rounded-xl border border-border/50 p-6 mb-5"
          >
            <h3 className="font-semibold mb-4">Profile Photo</h3>
            <div className="flex items-center gap-5">
              <Avatar className="h-20 w-20 ring-2 ring-border">
                <AvatarImage src={form.profilePhotoUrl} />
                <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-2xl">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handlePhotoUpload(file);
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => photoInputRef.current?.click()}
                  disabled={photoUploading || isUploading}
                  data-ocid="editprofile.photo.upload_button"
                  className="border-border/60"
                >
                  {photoUploading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Camera className="h-4 w-4 mr-2" /> Upload Photo
                    </>
                  )}
                </Button>
                {photoUploading && (
                  <Progress value={uploadProgress} className="mt-2 h-1.5" />
                )}
                <p className="text-xs text-muted-foreground mt-2">
                  JPG, PNG or WebP. Max 5MB.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Basic Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-xl border border-border/50 p-6 mb-5 space-y-4"
          >
            <h3 className="font-semibold">Basic Information</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  data-ocid="editprofile.name.input"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="e.g. Amrita Singh"
                  className="bg-background/50 border-border/60"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="age">
                  Age <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="age"
                  type="number"
                  min={10}
                  max={100}
                  data-ocid="editprofile.age.input"
                  value={form.age}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, age: e.target.value }))
                  }
                  placeholder="e.g. 28"
                  className="bg-background/50 border-border/60"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>
                Department <span className="text-destructive">*</span>
              </Label>
              <Select
                value={form.department}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, department: v as Department }))
                }
              >
                <SelectTrigger
                  data-ocid="editprofile.department.select"
                  className="bg-background/50 border-border/60"
                >
                  <SelectValue placeholder="Select your department" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {ALL_DEPARTMENTS.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {DEPT_LABELS[dept]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="experience">
                  Experience (years) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="experience"
                  type="number"
                  min={0}
                  max={60}
                  data-ocid="editprofile.experience.input"
                  value={form.experience}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, experience: e.target.value }))
                  }
                  placeholder="e.g. 5"
                  className="bg-background/50 border-border/60"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label>Availability</Label>
                <Select
                  value={form.availability}
                  onValueChange={(v) =>
                    setForm((p) => ({ ...p, availability: v }))
                  }
                >
                  <SelectTrigger
                    data-ocid="editprofile.availability.select"
                    className="bg-background/50 border-border/60"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {AVAILABILITY_OPTIONS.map((opt) => (
                      <SelectItem key={opt} value={opt}>
                        {opt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>

          {/* Contact & Languages */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-card rounded-xl border border-border/50 p-6 mb-5 space-y-4"
          >
            <h3 className="font-semibold">Contact & Skills</h3>

            <div className="space-y-1.5">
              <Label htmlFor="contact">Contact Number</Label>
              <Input
                id="contact"
                data-ocid="editprofile.contact.input"
                value={form.contactNumber}
                onChange={(e) =>
                  setForm((p) => ({ ...p, contactNumber: e.target.value }))
                }
                placeholder="e.g. +91 98765 43210"
                className="bg-background/50 border-border/60"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="languages">Languages Known</Label>
              <Input
                id="languages"
                data-ocid="editprofile.languages.input"
                value={form.languages}
                onChange={(e) =>
                  setForm((p) => ({ ...p, languages: e.target.value }))
                }
                placeholder="e.g. Punjabi, Hindi, English"
                className="bg-background/50 border-border/60"
              />
              <p className="text-xs text-muted-foreground">Comma-separated</p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="previousMovies">Previously Worked Movies</Label>
              <Input
                id="previousMovies"
                data-ocid="editprofile.movies.input"
                value={form.previousMovies}
                onChange={(e) =>
                  setForm((p) => ({ ...p, previousMovies: e.target.value }))
                }
                placeholder="e.g. Qismat, Shadaa, Carry On Jatta"
                className="bg-background/50 border-border/60"
              />
              <p className="text-xs text-muted-foreground">Comma-separated</p>
            </div>
          </motion.div>

          {/* Movie Type Interest */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-xl border border-border/50 p-6 mb-5"
          >
            <h3 className="font-semibold mb-4">
              Types of Movies I Want to Work In
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {MOVIE_TYPES.map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <Checkbox
                    id={`movie-${type}`}
                    checked={form.movieTypeInterest.includes(type)}
                    onCheckedChange={() => toggleMovieType(type)}
                    data-ocid="editprofile.movietype.checkbox"
                    className="border-border/60"
                  />
                  <Label
                    htmlFor={`movie-${type}`}
                    className="text-sm cursor-pointer"
                  >
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-card rounded-xl border border-border/50 p-6 mb-5"
          >
            <h3 className="font-semibold mb-4">About You</h3>
            <Textarea
              data-ocid="editprofile.bio.textarea"
              value={form.bio}
              onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
              placeholder="Tell the industry about yourself, your style, your strengths..."
              className="bg-background/50 border-border/60 min-h-[120px]"
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground mt-1">
              {form.bio.length}/500
            </p>
          </motion.div>

          {/* Showreel (actors only) */}
          {form.department === Department.actorProfession && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-xl border border-border/50 p-6 mb-5"
            >
              <h3 className="font-semibold mb-2">Showreel</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Upload your showreel video to showcase your acting skills.
              </p>
              <div className="space-y-3">
                <input
                  ref={showreelInputRef}
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleShowreelUpload(file);
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => showreelInputRef.current?.click()}
                  disabled={isUploading}
                  data-ocid="editprofile.showreel.upload_button"
                  className="border-accent/30 text-accent hover:bg-accent/10"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" /> Upload Showreel
                    </>
                  )}
                </Button>
                {isUploading && (
                  <Progress value={uploadProgress} className="h-1.5" />
                )}
                {form.showreelUrl && (
                  <p className="text-xs text-green-400">
                    ✓ Showreel uploaded successfully
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* Submit */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3 pt-2"
          >
            <Button
              type="submit"
              disabled={isPending || isUploading}
              data-ocid="editprofile.submit.button"
              className="gold-gradient text-primary-foreground hover:opacity-90 flex-1 py-5 text-base font-semibold"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />{" "}
                  {isEdit ? "Saving..." : "Creating..."}
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />{" "}
                  {isEdit ? "Save Changes" : "Create Portfolio"}
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: "/my-profile" })}
              data-ocid="editprofile.cancel.button"
              className="border-border/60 py-5"
            >
              Cancel
            </Button>
          </motion.div>
        </form>
      </div>
    </main>
  );
}
