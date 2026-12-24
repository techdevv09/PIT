import {
  Clapperboard,
  Cpu,
  FlaskConical,
  Globe2,
  Landmark,
  PawPrint,
  PenLine,
  Sparkles,
  Trees,
  Trophy,
  UtensilsCrossed,
} from 'lucide-react';
import type { CategoryMeta } from '../types/game';

interface CategoryIconProps {
  icon: CategoryMeta['icon'];
  className?: string;
}

export function CategoryIcon({ icon, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (icon) {
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'UtensilsCrossed':
      return <UtensilsCrossed className={className} />;
    case 'PawPrint':
      return <PawPrint className={className} />;
    case 'Trees':
      return <Trees className={className} />;
    case 'Landmark':
      return <Landmark className={className} />;
    case 'FlaskConical':
      return <FlaskConical className={className} />;
    case 'Globe2':
      return <Globe2 className={className} />;
    case 'Trophy':
      return <Trophy className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Clapperboard':
      return <Clapperboard className={className} />;
    case 'PenLine':
      return <PenLine className={className} />;
  }
}
