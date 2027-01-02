import React from 'react';

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showSlogan?: boolean;
  showWordmark?: boolean;
  className?: string;
}

const OFFICIAL_SLOGAN =
  'Quem entende de obra, encontra na OneClickObra. Conectando clientes, profissionais e oportunidades na construção civil com transparência e agilidade.';

export function OneClickObraMonogramIcon({
  className = 'h-10 w-12',
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const isDark = variant === 'dark';

  // Paleta executiva adaptada preservando 100% do desenho vetorial original
  const palette = isDark
    ? {
        base: '#B88A44', // Bronze dourado
        roof: '#F5F2EB', // Bege areia
        wallLeft: '#9E472A', // Terracota
        wallRight: '#B88A44', // Bronze dourado
        windowDark: '#1B302C', // Verde esmeralda profundo
        glassMain: '#1B302C',
        glassStroke: '#F5F2EB',
        blockLeftMain: '#F5F2EB',
        blockLeftSide: '#D6CFC7',
        doorAccent: '#9E472A',
        glassLeft: '#1B302C',
        glassMid: '#1B302C',
        glassReflection: '#F5F2EB',
        overhang: '#B88A44',
        blockRightDark: '#7D351E',
        blockRightMain: '#9E472A',
        windowRight: '#1B302C',
        windowRightStroke: '#F5F2EB',
        cursorFill: '#F5F2EB',
        cursorStroke: '#9E472A',
      }
    : {
        base: '#64748B', // Marrom madeira
        roof: '#1B302C', // Verde esmeralda profundo
        wallLeft: '#7D351E', // Terracota escuro
        wallRight: '#9E472A', // Terracota
        windowDark: '#1B302C',
        glassMain: '#E8E3D9',
        glassStroke: '#1B302C',
        blockLeftMain: '#1B302C',
        blockLeftSide: '#64748B',
        doorAccent: '#9E472A',
        glassLeft: '#D6CFC7',
        glassMid: '#E8E3D9',
        glassReflection: '#FFFFFF',
        overhang: '#64748B',
        blockRightDark: '#7D351E',
        blockRightMain: '#9E472A',
        windowRight: '#E8E3D9',
        windowRightStroke: '#1B302C',
        cursorFill: '#F5F2EB',
        cursorStroke: '#1B302C',
      };

  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g className="oco-logo-structure">
        {/* Base / Solo */}
        <rect x="4" y="88" width="112" height="5" rx="2.5" fill={palette.base} />

        {/* Telhado principal (2º pavimento) */}
        <polygon points="16,32 58,12 104,34 104,40 58,19 16,38" fill={palette.roof} />

        {/* Paredes 2º pavimento (Terracota / Sombra) */}
        <polygon points="22,36 58,19 58,60 22,60" fill={palette.wallLeft} />
        <polygon points="58,19 98,37 98,65 58,65" fill={palette.wallRight} />

        {/* Janelas 2º pavimento */}
        <polygon points="44,28 56,23 56,52 44,52" fill={palette.windowDark} />
        <polygon
          points="72,33 92,41 92,58 72,58"
          fill={palette.glassMain}
          stroke={palette.glassStroke}
          strokeWidth="2.5"
        />

        {/* Bloco esquerdo (Esmeralda / Madeira e vidro) */}
        <polygon points="8,54 42,42 62,48 62,88 8,88" fill={palette.blockLeftMain} />
        <polygon points="42,42 62,48 62,88 42,88" fill={palette.blockLeftSide} />
        <rect x="13" y="60" width="13" height="28" fill={palette.doorAccent} />
        <polygon points="29,57 41,53 41,88 29,88" fill={palette.glassLeft} />
        <polygon points="44,53 58,57 58,88 44,88" fill={palette.glassMid} />
        <line
          x1="32"
          y1="75"
          x2="39"
          y2="62"
          stroke={palette.glassReflection}
          strokeWidth="2"
          opacity="0.7"
        />
        <line
          x1="47"
          y1="78"
          x2="55"
          y2="63"
          stroke={palette.glassReflection}
          strokeWidth="2"
          opacity="0.7"
        />

        {/* Marquise central */}
        <polygon points="62,56 80,53 84,58 62,62" fill={palette.overhang} />

        {/* Bloco direito (Terracota) */}
        <polygon points="74,52 94,46 112,53 112,88 74,88" fill={palette.blockRightDark} />
        <polygon points="94,46 112,53 112,88 94,88" fill={palette.blockRightMain} />
        <rect
          x="97"
          y="61"
          width="12"
          height="27"
          fill={palette.windowRight}
          stroke={palette.windowRightStroke}
          strokeWidth="2"
        />
        <line
          x1="100"
          y1="80"
          x2="107"
          y2="67"
          stroke={palette.glassReflection}
          strokeWidth="2"
          opacity="0.7"
        />
      </g>

      {/* Cursor de clique com micro-animação suave */}
      <g className="oco-logo-cursor">
        <polygon
          points="83,8 87,25 91,20 96,27 99,24 94,17 100,15"
          fill={palette.cursorFill}
          stroke={palette.cursorStroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function Logo({
  size = 'md',
  variant = 'dark',
  showSlogan = false,
  showWordmark = true,
  className = '',
}: LogoProps) {
  const isDark = variant === 'dark';

  const dims = {
    sm: { icon: 'h-8 w-10', title: 'text-lg sm:text-xl', slogan: 'text-[10px]' },
    md: { icon: 'h-10 w-12', title: 'text-2xl', slogan: 'text-[11px]' },
    lg: { icon: 'h-12 w-14 sm:h-14 sm:w-16', title: 'text-2xl sm:text-3xl', slogan: 'text-xs' },
  }[size];

  return (
    <div
      className={`oco-logo-wrapper group inline-flex items-center gap-2.5 text-left select-none ${className}`}
    >
      <OneClickObraMonogramIcon
        variant={variant}
        className={`${dims.icon} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      />
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <div className={`${dims.title} font-extrabold tracking-tight`}>
            <span className={isDark ? 'text-[#F5F2EB]' : 'text-[#1B302C]'}>One</span>
            <span className="text-[#9E472A]">Click</span>
            <span className={isDark ? 'text-[#F5F2EB]' : 'text-[#1B302C]'}>Obra</span>
          </div>
          {showSlogan && (
            <span
              className={`${dims.slogan} oco-slogan-reveal mt-1 max-w-md leading-snug font-medium ${
                isDark ? 'text-[#F5F2EB]/80' : 'text-[#64748B]'
              }`}
            >
              {OFFICIAL_SLOGAN}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default Logo;
