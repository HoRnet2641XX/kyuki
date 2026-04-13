import { CharacterId } from "@/types";

interface SigilProps {
  color: string;
  className?: string;
}

function MesugakiSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1.5">
        <circle r="80" opacity="0.5" />
        <circle r="60" strokeDasharray="8 6" />
        <path d="M0,-75 L15,-20 L70,30 L20,20 L0,80 L-20,20 L-70,30 L-15,-20 Z" strokeWidth="1.2" />
        <path d="M0,-55 C15,-30 30,-15 0,10 C-30,-15 -15,-30 0,-55Z" fill={color} opacity="0.3" />
        <path d="M0,15 C10,30 20,55 0,75 C-20,55 -10,30 0,15Z" fill={color} opacity="0.2" />
        <line x1="-40" y1="-40" x2="40" y2="40" strokeDasharray="4 4" />
        <line x1="40" y1="-40" x2="-40" y2="40" strokeDasharray="4 4" />
        <circle r="8" fill={color} opacity="0.4" />
      </g>
    </svg>
  );
}

function TsundereFSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1.2">
        <line x1="0" y1="-85" x2="0" y2="85" />
        <line x1="-65" y1="0" x2="65" y2="0" />
        <circle r="35" />
        <circle r="75" strokeDasharray="6 8" />
        <path d="M0,-35 C12,-20 12,-10 0,0 C-12,-10 -12,-20 0,-35Z" fill={color} opacity="0.25" />
        <path d="M35,0 C20,12 10,12 0,0 C10,-12 20,-12 35,0Z" fill={color} opacity="0.2" />
        <path d="M0,35 C-12,20 -12,10 0,0 C12,10 12,20 0,35Z" fill={color} opacity="0.25" />
        <path d="M-35,0 C-20,-12 -10,-12 0,0 C-10,12 -20,12 -35,0Z" fill={color} opacity="0.2" />
        <circle r="5" fill={color} opacity="0.4" />
        <circle cy="-75" r="3" fill={color} opacity="0.3" />
        <circle cy="75" r="3" fill={color} opacity="0.3" />
      </g>
    </svg>
  );
}

function OneesanSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1">
        <circle r="78" strokeDasharray="3 5" />
        <circle r="55" />
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <path key={r} d="M0,-50 C20,-30 20,0 0,20 C-20,0 -20,-30 0,-50Z" fill={color} opacity="0.15" transform={`rotate(${r})`} />
        ))}
        <circle r="8" fill={color} opacity="0.3" />
      </g>
    </svg>
  );
}

function IyashiSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1.2">
        <circle r="80" />
        <circle r="50" strokeDasharray="4 6" />
        <path d="M0,50 L0,-30 C-20,-50 -40,-60 -30,-80" strokeWidth="1.5" />
        <path d="M0,-30 C20,-50 40,-60 30,-80" strokeWidth="1.5" />
        <path d="M0,-10 C-15,-20 -25,-15 -35,-25" />
        <path d="M0,-10 C15,-20 25,-15 35,-25" />
        <circle cx="-30" cy="-80" r="10" fill={color} opacity="0.15" />
        <circle cx="30" cy="-80" r="10" fill={color} opacity="0.15" />
        <circle cx="-35" cy="-25" r="7" fill={color} opacity="0.12" />
        <circle cx="35" cy="-25" r="7" fill={color} opacity="0.12" />
        <circle cy="50" r="6" fill={color} opacity="0.2" />
      </g>
    </svg>
  );
}

function ChijoSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1.2">
        <path d="M0,-80 L0,80" strokeDasharray="6 4" />
        <line x1="-25" y1="-40" x2="25" y2="-40" />
        <line x1="-20" y1="40" x2="20" y2="40" />
        <circle r="45" />
        <path d="M-30,-60 C-30,-30 30,0 30,30 C30,50 15,60 0,60 C-15,60 -30,50 -30,30 C-30,0 30,-30 30,-60" strokeWidth="1.5" opacity="0.6" />
        <polygon points="0,-80 -8,-65 8,-65" fill={color} opacity="0.3" />
        <polygon points="0,80 -8,65 8,65" fill={color} opacity="0.3" />
        <circle r="5" fill={color} opacity="0.35" />
      </g>
    </svg>
  );
}

function InuSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1.2">
        <circle r="78" strokeDasharray="3 5" />
        <path d="M-15,-70 A55,55 0 0,1 -15,10 A35,35 0 0,0 -15,-70Z" fill={color} opacity="0.12" />
        <path d="M-10,-40 L0,-55 L10,-40" />
        <path d="M-10,-40 L0,-25 L10,-40" />
        <circle r="40" strokeDasharray="4 6" opacity="0.5" />
        <circle cx="20" cy="-30" r="2" fill={color} opacity="0.4" />
        <circle cx="30" cy="-50" r="1.5" fill={color} opacity="0.3" />
        <circle cx="35" cy="-15" r="1.5" fill={color} opacity="0.3" />
        <circle r="4" fill={color} opacity="0.3" />
      </g>
    </svg>
  );
}

function TsundereMSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1">
        <line x1="0" y1="-80" x2="0" y2="80" />
        <line x1="-69" y1="-40" x2="69" y2="40" />
        <line x1="-69" y1="40" x2="69" y2="-40" />
        <path d="M0,-80 L-8,-65 M0,-80 L8,-65" strokeWidth="1.2" />
        <path d="M0,80 L-8,65 M0,80 L8,65" strokeWidth="1.2" />
        <path d="M-69,-40 L-56,-38 M-69,-40 L-60,-30" strokeWidth="1.2" />
        <path d="M69,40 L56,38 M69,40 L60,30" strokeWidth="1.2" />
        <path d="M-69,40 L-56,38 M-69,40 L-60,30" strokeWidth="1.2" />
        <path d="M69,-40 L56,-38 M69,-40 L60,-30" strokeWidth="1.2" />
        <circle r="25" opacity="0.4" />
        <polygon points="0,-12 10.4,6 -10.4,6" fill={color} opacity="0.15" />
        <polygon points="0,12 10.4,-6 -10.4,-6" fill={color} opacity="0.15" />
      </g>
    </svg>
  );
}

function OraoraSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1.2">
        <circle r="75" strokeDasharray="5 5" />
        <path d="M-50,20 L-35,-15 L-20,10 L0,-40 L20,10 L35,-15 L50,20" strokeWidth="1.8" />
        <line x1="-50" y1="20" x2="50" y2="20" />
        <path d="M0,-40 L0,-70" />
        <circle cy="-70" r="6" fill={color} opacity="0.2" />
        <path d="M-30,30 L-30,55 M30,30 L30,55" opacity="0.5" />
        <line x1="-30" y1="55" x2="30" y2="55" opacity="0.5" />
        <circle r="5" fill={color} opacity="0.35" />
      </g>
    </svg>
  );
}

function ShinshiSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1.2">
        <path d="M0,-75 L50,-40 L50,25 C50,55 25,75 0,85 C-25,75 -50,55 -50,25 L-50,-40 Z" opacity="0.5" />
        <path d="M0,-55 L30,-30 L30,15 C30,35 15,50 0,58 C-15,50 -30,35 -30,15 L-30,-30 Z" />
        <line x1="0" y1="-55" x2="0" y2="58" strokeDasharray="3 3" opacity="0.4" />
        <path d="M-8,-20 C-8,-10 -15,0 -15,10 C-15,15 -10,18 -5,15 L0,10 L5,15 C10,18 15,15 15,10 C15,0 8,-10 8,-20" strokeWidth="1.5" opacity="0.6" />
        <circle cy="-25" r="4" fill={color} opacity="0.3" />
      </g>
    </svg>
  );
}

function ShitsujiSigil({ color, className }: SigilProps) {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <g transform="translate(100,100)" fill="none" stroke={color} strokeWidth="1.2">
        <circle r="75" strokeDasharray="10 5 3 5" />
        <circle r="18" cy="-30" />
        <line x1="0" y1="-12" x2="0" y2="45" strokeWidth="1.5" />
        <path d="M-8,30 L8,30" strokeWidth="1.5" />
        <path d="M-6,40 L6,40" strokeWidth="1.5" />
        <path d="M-10,45 L10,45" strokeWidth="1.5" />
        <path d="M-55,0 C-40,-5 -25,0 -18,-15" strokeDasharray="4 3" opacity="0.4" />
        <path d="M55,0 C40,-5 25,0 18,-15" strokeDasharray="4 3" opacity="0.4" />
        <circle cx="-55" cy="0" r="3" fill={color} opacity="0.25" />
        <circle cx="55" cy="0" r="3" fill={color} opacity="0.25" />
      </g>
    </svg>
  );
}

const SIGIL_MAP: Record<CharacterId, React.FC<SigilProps>> = {
  mesugaki: MesugakiSigil,
  tsundere_f: TsundereFSigil,
  oneesan: OneesanSigil,
  iyashi: IyashiSigil,
  chijo: ChijoSigil,
  inu: InuSigil,
  tsundere_m: TsundereMSigil,
  oraora: OraoraSigil,
  shinshi: ShinshiSigil,
  shitsuji: ShitsujiSigil,
};

/**
 * Stable wrapper component. Looks up the correct sigil by id during its own
 * render, which keeps React's reconciliation happy — the consumer always
 * sees the same component type (`Sigil`), regardless of the id prop.
 */
export function Sigil({
  id,
  color,
  className,
}: { id: CharacterId } & SigilProps) {
  const Component = SIGIL_MAP[id];
  if (!Component) return null;
  return <Component color={color} className={className} />;
}

export type { SigilProps };
