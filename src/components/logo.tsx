import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  iconOnly?: boolean;
};

export function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 font-headline',
        className
      )}
    >
      <div className="rounded-md bg-primary p-1.5">
        <Zap className="h-5 w-5 text-primary-foreground" />
      </div>
      {!iconOnly && (
        <span className="text-xl font-bold tracking-tight text-foreground">
          RifaZap
        </span>
      )}
    </div>
  );
}
