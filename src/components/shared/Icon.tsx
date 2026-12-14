import {
  Award, Briefcase, Calendar, CircleHelp, Clock, Compass, FileText, Globe, GraduationCap, HardHat, House,
  Layers, Link2, Map, MessageCircle, Palmtree, Plane, ShieldCheck, Mail, Phone, MapPin, Check, ArrowRight,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  home: House, globe: Globe, plane: Plane, graduation: GraduationCap, award: Award, clock: Clock, file: FileText,
  map: Map, compass: Compass, briefcase: Briefcase, message: MessageCircle, calendar: Calendar, help: CircleHelp,
  palmtree: Palmtree, hardhat: HardHat, shield: ShieldCheck, layers: Layers, link: Link2, mail: Mail, phone: Phone,
  pin: MapPin, check: Check, arrow: ArrowRight,
};

export function Icon({ name, className, strokeWidth = 1.75 }: { name: string; className?: string; strokeWidth?: number }) {
  const Cmp = icons[name] ?? Globe;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
