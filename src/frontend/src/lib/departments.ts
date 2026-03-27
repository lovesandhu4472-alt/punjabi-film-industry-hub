import {
  Briefcase,
  Camera,
  Film,
  Mic,
  Mic2,
  Music,
  Paintbrush,
  PenLine,
  PersonStanding,
  Scissors,
  Shirt,
  Sparkles,
  Star,
  Volume2,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Department } from "../backend";

export const DEPT_LABELS: Record<Department, string> = {
  [Department.director]: "Director",
  [Department.actorProfession]: "Actor",
  [Department.producer]: "Producer",
  [Department.writer]: "Writer",
  [Department.cinematographer]: "Cinematographer",
  [Department.editor]: "Editor",
  [Department.musicDirector]: "Music Director",
  [Department.choreographer]: "Choreographer",
  [Department.costumeDesigner]: "Costume Designer",
  [Department.makeupArtist]: "Makeup Artist",
  [Department.soundEngineer]: "Sound Engineer",
  [Department.stuntCoordinator]: "Stunt Coordinator",
  [Department.artDirector]: "Art Director",
  [Department.lyricist]: "Lyricist",
  [Department.playbackSinger]: "Playback Singer",
};

export const DEPT_ICONS: Record<Department, LucideIcon> = {
  [Department.director]: Film,
  [Department.actorProfession]: Star,
  [Department.producer]: Briefcase,
  [Department.writer]: PenLine,
  [Department.cinematographer]: Camera,
  [Department.editor]: Scissors,
  [Department.musicDirector]: Music,
  [Department.choreographer]: PersonStanding,
  [Department.costumeDesigner]: Shirt,
  [Department.makeupArtist]: Sparkles,
  [Department.soundEngineer]: Volume2,
  [Department.stuntCoordinator]: Zap,
  [Department.artDirector]: Paintbrush,
  [Department.lyricist]: Mic,
  [Department.playbackSinger]: Mic2,
};

export const DEPT_DESCRIPTIONS: Record<Department, string> = {
  [Department.director]: "Visionary storytellers who bring scripts to life",
  [Department.actorProfession]: "Performers who embody characters on screen",
  [Department.producer]: "Creative leads who manage film production",
  [Department.writer]: "Wordsmiths who craft compelling screenplays",
  [Department.cinematographer]: "Visual artists who capture the perfect shot",
  [Department.editor]: "Post-production experts who shape the final cut",
  [Department.musicDirector]: "Maestros who compose iconic film scores",
  [Department.choreographer]:
    "Dance masters who design unforgettable sequences",
  [Department.costumeDesigner]:
    "Fashion artists who dress characters perfectly",
  [Department.makeupArtist]: "Transformation experts in beauty & prosthetics",
  [Department.soundEngineer]:
    "Audio professionals delivering crystal-clear sound",
  [Department.stuntCoordinator]: "Adrenaline experts who execute safe action",
  [Department.artDirector]: "Design visionaries who build immersive worlds",
  [Department.lyricist]: "Poets who write the words to beloved songs",
  [Department.playbackSinger]:
    "Vocalists who give voice to on-screen performances",
};

export const ALL_DEPARTMENTS = Object.values(Department);

export const DEPT_COLORS: Record<Department, string> = {
  [Department.director]: "from-primary/20 to-primary/5 border-primary/30",
  [Department.actorProfession]: "from-accent/20 to-accent/5 border-accent/30",
  [Department.producer]: "from-blue-500/20 to-blue-500/5 border-blue-500/30",
  [Department.writer]:
    "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30",
  [Department.cinematographer]:
    "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30",
  [Department.editor]:
    "from-orange-500/20 to-orange-500/5 border-orange-500/30",
  [Department.musicDirector]:
    "from-violet-500/20 to-violet-500/5 border-violet-500/30",
  [Department.choreographer]:
    "from-pink-500/20 to-pink-500/5 border-pink-500/30",
  [Department.costumeDesigner]:
    "from-rose-500/20 to-rose-500/5 border-rose-500/30",
  [Department.makeupArtist]:
    "from-fuchsia-500/20 to-fuchsia-500/5 border-fuchsia-500/30",
  [Department.soundEngineer]:
    "from-teal-500/20 to-teal-500/5 border-teal-500/30",
  [Department.stuntCoordinator]:
    "from-red-500/20 to-red-500/5 border-red-500/30",
  [Department.artDirector]: "from-lime-500/20 to-lime-500/5 border-lime-500/30",
  [Department.lyricist]:
    "from-yellow-500/20 to-yellow-500/5 border-yellow-500/30",
  [Department.playbackSinger]:
    "from-indigo-500/20 to-indigo-500/5 border-indigo-500/30",
};

export const DEPT_ICON_COLORS: Record<Department, string> = {
  [Department.director]: "text-primary",
  [Department.actorProfession]: "text-accent",
  [Department.producer]: "text-blue-400",
  [Department.writer]: "text-emerald-400",
  [Department.cinematographer]: "text-cyan-400",
  [Department.editor]: "text-orange-400",
  [Department.musicDirector]: "text-violet-400",
  [Department.choreographer]: "text-pink-400",
  [Department.costumeDesigner]: "text-rose-400",
  [Department.makeupArtist]: "text-fuchsia-400",
  [Department.soundEngineer]: "text-teal-400",
  [Department.stuntCoordinator]: "text-red-400",
  [Department.artDirector]: "text-lime-400",
  [Department.lyricist]: "text-yellow-400",
  [Department.playbackSinger]: "text-indigo-400",
};
