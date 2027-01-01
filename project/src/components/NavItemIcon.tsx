import {
  BookOpen,
  Building2,
  Calculator,
  ClipboardList,
  Compass,
  FileText,
  HardHat,
  Home,
  MapPin,
  MessageSquare,
  Package,
  UserPlus,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

const ROUTE_ICONS: Record<string, LucideIcon> = {
  home: Home,
  'sobre-nos': Building2,
  servicos: Wrench,
  cadastro: UserPlus,
  professionals: Users,
  'sou-profissional': HardHat,
  vagas: MapPin,
  materiais: Package,
  comunidade: MessageSquare,
  contratos: FileText,
  calculadora: Calculator,
  guias: Compass,
  orcamentos: ClipboardList,
  aprender: BookOpen,
};

export default function NavItemIcon({ route, label }: { route: string; label?: string }) {
  let Icon = ROUTE_ICONS[route] ?? Building2;

  if (label?.includes('Início') || label?.includes('Home')) Icon = Home;
  if (label?.includes('Profissionais')) Icon = Users;
  if (label?.includes('Vagas')) Icon = route === 'vagas' ? MapPin : ROUTE_ICONS.vagas;
  if (label?.includes('Materiais')) Icon = Package;
  if (label?.includes('Comunidade')) Icon = MessageSquare;
  if (label?.includes('Regiões') || label?.includes('Andradina')) Icon = MapPin;
  if (label?.includes('Aprender')) Icon = BookOpen;

  return <Icon size={15} strokeWidth={2} aria-hidden="true" />;
}
