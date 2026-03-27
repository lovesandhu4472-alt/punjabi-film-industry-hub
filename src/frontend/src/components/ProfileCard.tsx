import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import type { Profile } from "../backend";
import { DEPT_ICON_COLORS, DEPT_LABELS } from "../lib/departments";

function availabilityClass(avail: string) {
  if (avail === "Available") return "availability-available";
  if (avail === "Busy") return "availability-busy";
  return "availability-open";
}

interface ProfileCardProps {
  profile: Profile;
  index: number;
  onClick: () => void;
  ocid: string;
}

export default function ProfileCard({
  profile,
  index,
  onClick,
  ocid,
}: ProfileCardProps) {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="w-full text-left bg-card rounded-xl p-5 border border-border/50 card-glow group cursor-pointer"
    >
      <div className="flex gap-4">
        <Avatar className="h-16 w-16 ring-2 ring-primary/20 shrink-0">
          <AvatarImage src={profile.profilePhotoUrl} alt={profile.name} />
          <AvatarFallback
            className="font-display font-bold text-lg"
            style={{
              background: "oklch(0.76 0.19 78 / 0.15)",
              color: "oklch(0.76 0.19 78)",
            }}
          >
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-bold text-base truncate group-hover:text-primary transition-colors">
            {profile.name}
          </h3>
          <p
            className={`text-sm font-medium ${DEPT_ICON_COLORS[profile.department]}`}
          >
            {DEPT_LABELS[profile.department]}
          </p>
          <Badge
            variant="outline"
            className={`mt-1.5 text-xs ${availabilityClass(profile.availability)}`}
          >
            {profile.availability}
          </Badge>
        </div>
      </div>
      {profile.bio && (
        <p className="mt-3 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {profile.bio}
        </p>
      )}
      {profile.experience > 0n && (
        <div className="mt-3 flex items-center gap-3 pt-3 border-t border-border/30">
          <span className="text-xs text-muted-foreground">
            {Number(profile.experience)} yrs experience
          </span>
          {profile.languages && (
            <span className="text-xs text-muted-foreground truncate">
              · {profile.languages.split(",")[0].trim()}
            </span>
          )}
        </div>
      )}
    </motion.button>
  );
}
