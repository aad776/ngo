import {
  HeartPulse,
  Utensils,
  Gamepad2,
  Users,
  Heart,
  HandHeart,
  Handshake,
  Home,
  Sparkles,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/** Map of icon names stored in the DB → lucide components. */
const map: Record<string, LucideIcon> = {
  "heart-pulse": HeartPulse,
  utensils: Utensils,
  "gamepad-2": Gamepad2,
  users: Users,
  heart: Heart,
  "hand-heart": HandHeart,
  handshake: Handshake,
  home: Home,
  sparkles: Sparkles,
  "shield-check": ShieldCheck,
};

export function Icon({ name, className }: { name: string | null | undefined; className?: string }) {
  const Cmp = (name && map[name]) || Sparkles;
  return <Cmp className={className} aria-hidden />;
}
