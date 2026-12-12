import React from 'react';

interface WinClapAnimalProps {
  levelNumber: number;
}

interface ClapAnimalProfile {
  id: string;
  name: string;
  bgFrom: string;
  bgTo: string;
  bodyColor: string;
  bellyColor: string;
  earColor: string;
  earInner: string;
  pawColor: string;
  noseColor: string;
  useCatVideo?: boolean;
}

const CLAP_CAT_VIDEO_SRC = '/assets/aistudio/VID-20261201-WA0009_ba4964db.mp4';

const CLAP_ANIMALS: ClapAnimalProfile[] = [
  {
    id: 'black_cat',
    name: 'Clapping Cat',
    bgFrom: '#f59e0b',
    bgTo: '#78350f',
    bodyColor: '#18181b',
    bellyColor: '#27272a',
    earColor: '#18181b',
    earInner: '#fb7185',
    pawColor: '#18181b',
    noseColor: '#fb7185',
    useCatVideo: true
  },
  {
    id: 'puppy',
    name: 'Happy Puppy',
    bgFrom: '#38bdf8',
    bgTo: '#1e3a8a',
    bodyColor: '#d97706',
    bellyColor: '#fef3c7',
    earColor: '#92400e',
    earInner: '#78350f',
    pawColor: '#f59e0b',
    noseColor: '#1e293b'
  },
  {
    id: 'panda',
    name: 'Cheering Panda',
    bgFrom: '#34d399',
    bgTo: '#064e3b',
    bodyColor: '#f8fafc',
    bellyColor: '#ffffff',
    earColor: '#0f172a',
    earInner: '#334155',
    pawColor: '#0f172a',
    noseColor: '#0f172a'
  },
  {
    id: 'monkey',
    name: 'Jolly Monkey',
    bgFrom: '#fbbf24',
    bgTo: '#713f12',
    bodyColor: '#92400e',
    bellyColor: '#fde68a',
    earColor: '#92400e',
    earInner: '#fde68a',
    pawColor: '#78350f',
    noseColor: '#451a03'
  },
  {
    id: 'bunny',
    name: 'Bouncy Bunny',
    bgFrom: '#f472b6',
    bgTo: '#831843',
    bodyColor: '#f8fafc',
    bellyColor: '#ffe4e6',
    earColor: '#f8fafc',
    earInner: '#fda4af',
    pawColor: '#f1f5f9',
    noseColor: '#fb7185'
  },
  {
    id: 'frog',
    name: 'Party Frog',
    bgFrom: '#a3e635',
    bgTo: '#14532d',
    bodyColor: '#22c55e',
    bellyColor: '#fef08a',
    earColor: '#22c55e',
    earInner: '#ffffff',
    pawColor: '#16a34a',
    noseColor: '#14532d'
  },
  {
    id: 'fox',
    name: 'Clever Fox',
    bgFrom: '#fb923c',
    bgTo: '#7c2d12',
    bodyColor: '#ea580c',
    bellyColor: '#fff7ed',
    earColor: '#ea580c',
    earInner: '#1e293b',
    pawColor: '#1e293b',
    noseColor: '#0f172a'
  },
  {
    id: 'penguin',
    name: 'Cool Penguin',
    bgFrom: '#22d3ee',
    bgTo: '#164e63',
    bodyColor: '#1e293b',
    bellyColor: '#f8fafc',
    earColor: '#1e293b',
    earInner: '#334155',
    pawColor: '#0f172a',
    noseColor: '#f97316'
  },
  {
    id: 'bear',
    name: 'Grizzly Bear',
    bgFrom: '#fbbf24',
    bgTo: '#451a03',
    bodyColor: '#78350f',
    bellyColor: '#d97706',
    earColor: '#78350f',
    earInner: '#f59e0b',
    pawColor: '#451a03',
    noseColor: '#1c1917'
  },
  {
    id: 'lion',
    name: 'Brave Lion',
    bgFrom: '#fde047',
    bgTo: '#713f12',
    bodyColor: '#f59e0b',
    bellyColor: '#fef3c7',
    earColor: '#b45309',
    earInner: '#fcd34d',
    pawColor: '#d97706',
    noseColor: '#78350f'
  },
  {
    id: 'tiger',
    name: 'Striped Tiger',
    bgFrom: '#f97316',
    bgTo: '#7c2d12',
    bodyColor: '#fb923c',
    bellyColor: '#ffedd5',
    earColor: '#ea580c',
    earInner: '#fed7aa',
    pawColor: '#ea580c',
    noseColor: '#be123c'
  },
  {
    id: 'koala',
    name: 'Cuddly Koala',
    bgFrom: '#818cf8',
    bgTo: '#312e81',
    bodyColor: '#94a3b8',
    bellyColor: '#e2e8f0',
    earColor: '#64748b',
    earInner: '#f1f5f9',
    pawColor: '#64748b',
    noseColor: '#1e293b'
  },
  {
    id: 'owl',
    name: 'Wise Owl',
    bgFrom: '#c084fc',
    bgTo: '#4c1d95',
    bodyColor: '#7c3aed',
    bellyColor: '#ede9fe',
    earColor: '#5b21b6',
    earInner: '#ddd6fe',
    pawColor: '#6d28d9',
    noseColor: '#f59e0b'
  },
  {
    id: 'duck',
    name: 'Lucky Duck',
    bgFrom: '#38bdf8',
    bgTo: '#0369a1',
    bodyColor: '#facc15',
    bellyColor: '#fef9c3',
    earColor: '#eab308',
    earInner: '#fde047',
    pawColor: '#eab308',
    noseColor: '#f97316'
  },
  {
    id: 'pig',
    name: 'Cheerful Piggy',
    bgFrom: '#f9a8d4',
    bgTo: '#831843',
    bodyColor: '#f472b6',
    bellyColor: '#fbcfe8',
    earColor: '#ec4899',
    earInner: '#fdf2f8',
    pawColor: '#db2777',
    noseColor: '#be185d'
  },
  {
    id: 'cow',
    name: 'Moo Cow',
    bgFrom: '#4ade80',
    bgTo: '#14532d',
    bodyColor: '#f8fafc',
    bellyColor: '#ffffff',
    earColor: '#1e293b',
    earInner: '#fda4af',
    pawColor: '#1e293b',
    noseColor: '#f472b6'
  },
  {
    id: 'raccoon',
    name: 'Bandit Raccoon',
    bgFrom: '#2dd4bf',
    bgTo: '#134e4a',
    bodyColor: '#64748b',
    bellyColor: '#cbd5e1',
    earColor: '#475569',
    earInner: '#e2e8f0',
    pawColor: '#1e293b',
    noseColor: '#0f172a'
  },
  {
    id: 'capybara',
    name: 'Chill Capybara',
    bgFrom: '#bef264',
    bgTo: '#365314',
    bodyColor: '#b45309',
    bellyColor: '#d97706',
    earColor: '#78350f',
    earInner: '#92400e',
    pawColor: '#78350f',
    noseColor: '#451a03'
  },
  {
    id: 'elephant',
    name: 'Baby Elephant',
    bgFrom: '#93c5fd',
    bgTo: '#1e3a8a',
    bodyColor: '#60a5fa',
    bellyColor: '#bfdbfe',
    earColor: '#3b82f6',
    earInner: '#fbcfe8',
    pawColor: '#3b82f6',
    noseColor: '#2563eb'
  },
  {
    id: 'red_panda',
    name: 'Red Panda',
    bgFrom: '#fca5a5',
    bgTo: '#7f1d1d',
    bodyColor: '#dc2626',
    bellyColor: '#fef2f2',
    earColor: '#991b1b',
    earInner: '#ffffff',
    pawColor: '#1c1917',
    noseColor: '#0f172a'
  }
];

export const getClapAnimalForLevel = (levelNumber: number): ClapAnimalProfile => {
  const index = Math.abs(levelNumber - 1) % CLAP_ANIMALS.length;
  return CLAP_ANIMALS[index];
};

const AnimatedClapAnimalSvg: React.FC<{ animal: ClapAnimalProfile }> = ({ animal }) => {
  const id = animal.id;
  const isBird = id === 'penguin' || id === 'owl' || id === 'duck';
  const isBunny = id === 'bunny';
  const isFrog = id === 'frog';
  const isLion = id === 'lion';
  const isElephant = id === 'elephant';
  const isPig = id === 'pig';
  const isCow = id === 'cow';
  const isPanda = id === 'panda';
  const isRaccoon = id === 'raccoon';
  const isTiger = id === 'tiger';
  const isFox = id === 'fox';
  const isKoala = id === 'koala';
  const isPuppy = id === 'puppy';
  const isMonkey = id === 'monkey';
  const isRedPanda = id === 'red_panda';
  const isCapybara = id === 'capybara';

  return (
    <svg
      viewBox="0 0 120 140"
      className="w-full h-full drop-shadow-md"
      aria-label={animal.name}
    >
      <defs>
        <radialGradient id={`clap-bg-${id}`} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor={animal.bgFrom} />
          <stop offset="100%" stopColor={animal.bgTo} />
        </radialGradient>
      </defs>

      {/* Spotlight backdrop */}
      <rect width="120" height="140" rx="14" fill={`url(#clap-bg-${id})`} />
      <ellipse cx="60" cy="126" rx="34" ry="7" fill="rgba(0,0,0,0.28)" />

      {/* Tail behind body for tailed animals */}
      {(isFox || isMonkey || isRaccoon || isLion || isTiger || isRedPanda || isPuppy) && (
        <path
          d={
            isMonkey
              ? 'M82 104 Q108 94 102 72 Q96 62 88 70'
              : 'M80 106 Q106 96 102 78 Q92 84 78 96 Z'
          }
          fill={isMonkey ? 'none' : animal.bodyColor}
          stroke={isMonkey ? animal.bodyColor : '#0f172a'}
          strokeWidth={isMonkey ? 5 : 2.2}
          strokeLinecap="round"
        />
      )}

      {/* Standing Body */}
      <g className="animate-clap-body">
        <ellipse
          cx="60"
          cy="97"
          rx="25"
          ry="27"
          fill={animal.bodyColor}
          stroke="#0f172a"
          strokeWidth="2.5"
        />

        {/* Belly Patch */}
        <ellipse cx="60" cy="100" rx="15" ry="18" fill={animal.bellyColor} />

        {/* Cow spots on belly */}
        {isCow && (
          <>
            <circle cx="48" cy="96" r="4.5" fill="#1e293b" />
            <circle cx="71" cy="105" r="3.8" fill="#1e293b" />
          </>
        )}

        {/* Owl chest feathers */}
        {id === 'owl' && (
          <path
            d="M52 94 Q56 98 60 94 Q64 98 68 94 M54 103 Q58 107 62 103 Q66 107 68 103"
            fill="none"
            stroke="#7c3aed"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}

        {/* Two Standing Feet */}
        <ellipse cx="48" cy="123" rx="9" ry="5" fill={animal.pawColor} stroke="#0f172a" strokeWidth="2" />
        <ellipse cx="72" cy="123" rx="9" ry="5" fill={animal.pawColor} stroke="#0f172a" strokeWidth="2" />
      </g>

      {/* Head Group */}
      <g className="animate-clap-head">
        {/* Lion Mane */}
        {isLion && (
          <circle cx="60" cy="48" r="29" fill="#b45309" stroke="#0f172a" strokeWidth="2.5" />
        )}

        {/* Ears / Ear Tufts */}
        {isBunny ? (
          <>
            <ellipse cx="47" cy="18" rx="6.5" ry="17" transform="rotate(-10 47 18)" fill={animal.earColor} stroke="#0f172a" strokeWidth="2.2" />
            <ellipse cx="47" cy="19" rx="3.2" ry="11" transform="rotate(-10 47 19)" fill={animal.earInner} />
            <ellipse cx="73" cy="18" rx="6.5" ry="17" transform="rotate(10 73 18)" fill={animal.earColor} stroke="#0f172a" strokeWidth="2.2" />
            <ellipse cx="73" cy="19" rx="3.2" ry="11" transform="rotate(10 73 19)" fill={animal.earInner} />
          </>
        ) : isElephant ? (
          <>
            <ellipse cx="30" cy="50" rx="13" ry="17" fill={animal.earColor} stroke="#0f172a" strokeWidth="2.2" />
            <ellipse cx="31" cy="51" rx="8" ry="11" fill={animal.earInner} />
            <ellipse cx="90" cy="50" rx="13" ry="17" fill={animal.earColor} stroke="#0f172a" strokeWidth="2.2" />
            <ellipse cx="89" cy="51" rx="8" ry="11" fill={animal.earInner} />
          </>
        ) : isPuppy ? (
          <>
            <ellipse cx="35" cy="52" rx="7" ry="14" transform="rotate(16 35 52)" fill={animal.earColor} stroke="#0f172a" strokeWidth="2.2" />
            <ellipse cx="85" cy="52" rx="7" ry="14" transform="rotate(-16 85 52)" fill={animal.earColor} stroke="#0f172a" strokeWidth="2.2" />
          </>
        ) : isFox || isRaccoon || isRedPanda || id === 'owl' ? (
          <>
            <polygon points="36,42 40,21 53,34" fill={animal.earColor} stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="84,42 80,21 67,34" fill={animal.earColor} stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="39,39 41,26 50,35" fill={animal.earInner} />
            <polygon points="81,39 79,26 70,35" fill={animal.earInner} />
          </>
        ) : !isBird && !isFrog ? (
          <>
            <circle
              cx="39"
              cy="33"
              r={isKoala || isMonkey ? 10.5 : 8}
              fill={animal.earColor}
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            <circle
              cx="39"
              cy="33"
              r={isKoala || isMonkey ? 6 : 4}
              fill={animal.earInner}
            />
            <circle
              cx="81"
              cy="33"
              r={isKoala || isMonkey ? 10.5 : 8}
              fill={animal.earColor}
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            <circle
              cx="81"
              cy="33"
              r={isKoala || isMonkey ? 6 : 4}
              fill={animal.earInner}
            />
          </>
        ) : null}

        {/* Cow little horns */}
        {isCow && (
          <>
            <path d="M44 30 Q40 20 46 21" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
            <path d="M76 30 Q80 20 74 21" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
          </>
        )}

        {/* Frog Bulging Top Eyes */}
        {isFrog && (
          <>
            <circle cx="46" cy="32" r="8" fill={animal.bodyColor} stroke="#0f172a" strokeWidth="2.2" />
            <circle cx="74" cy="32" r="8" fill={animal.bodyColor} stroke="#0f172a" strokeWidth="2.2" />
          </>
        )}

        {/* Main Head */}
        <ellipse
          cx="60"
          cy="50"
          rx={isCapybara ? 25 : 23}
          ry={isCapybara ? 19 : 21}
          fill={animal.bodyColor}
          stroke="#0f172a"
          strokeWidth="2.5"
        />

        {/* Monkey / Penguin / Fox Face Mask */}
        {isMonkey && (
          <ellipse cx="60" cy="54" rx="17" ry="13" fill={animal.earInner} />
        )}
        {id === 'penguin' && (
          <path d="M42 54 Q42 36 53 40 Q60 44 67 40 Q78 36 78 54 Q76 68 60 68 Q44 68 42 54 Z" fill="#f8fafc" />
        )}
        {isFox && (
          <path d="M38 52 Q48 56 60 66 Q72 56 82 52 Q76 69 60 70 Q44 69 38 52 Z" fill="#fff7ed" />
        )}
        {isRedPanda && (
          <>
            <ellipse cx="47" cy="56" rx="7" ry="4.5" fill="#ffffff" />
            <ellipse cx="73" cy="56" rx="7" ry="4.5" fill="#ffffff" />
          </>
        )}

        {/* Tiger Stripes */}
        {isTiger && (
          <path
            d="M55 31 L60 37 L65 31 M39 48 L45 50 M81 48 L75 50"
            fill="none"
            stroke="#0f172a"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        )}

        {/* Panda / Raccoon Eye Patches */}
        {(isPanda || isRaccoon) && (
          <>
            <ellipse cx="49" cy="48" rx="6.5" ry="5.5" transform="rotate(-15 49 48)" fill="#0f172a" />
            <ellipse cx="71" cy="48" rx="6.5" ry="5.5" transform="rotate(15 71 48)" fill="#0f172a" />
          </>
        )}

        {/* Expressive Happy Eyes */}
        {isCapybara ? (
          <>
            <path d="M44 46 Q49 43 53 46" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M67 46 Q71 43 76 46" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="49" cy={isFrog ? 32 : 47} r="4.2" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="71" cy={isFrog ? 32 : 47} r="4.2" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="49.5" cy={isFrog ? 32 : 47} r="2.2" fill="#0f172a" />
            <circle cx="71.5" cy={isFrog ? 32 : 47} r="2.2" fill="#0f172a" />
            <circle cx="48.5" cy={isFrog ? 31 : 46} r="0.9" fill="#ffffff" />
            <circle cx="70.5" cy={isFrog ? 31 : 46} r="0.9" fill="#ffffff" />
          </>
        )}

        {/* Rosy Cheeks */}
        <circle cx="42" cy="55" r="3.2" fill="rgba(244,63,94,0.45)" />
        <circle cx="78" cy="55" r="3.2" fill="rgba(244,63,94,0.45)" />

        {/* Muzzle / Beak / Trunk / Snout */}
        {isBird ? (
          <polygon points="54,52 66,52 60,61" fill={animal.noseColor} stroke="#0f172a" strokeWidth="1.8" strokeLinejoin="round" />
        ) : isElephant ? (
          <path d="M56 51 Q60 66 71 58" fill="none" stroke={animal.bodyColor} strokeWidth="7" strokeLinecap="round" />
        ) : isPig ? (
          <>
            <ellipse cx="60" cy="56" rx="8.5" ry="6" fill={animal.earInner} stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="57" cy="56" r="1.5" fill={animal.noseColor} />
            <circle cx="63" cy="56" r="1.5" fill={animal.noseColor} />
          </>
        ) : (
          <>
            <ellipse cx="60" cy="57" rx="9" ry="6.5" fill={isCow ? '#fbcfe8' : animal.bellyColor} />
            <ellipse cx="60" cy="54.5" rx={isKoala ? 4.5 : 3.5} ry={isKoala ? 5.5 : 2.6} fill={animal.noseColor} />
          </>
        )}

        {/* Cheerful Open Laughing Mouth */}
        {!isBird && !isElephant && (
          <path
            d="M54 60 Q60 66 66 60 Z"
            fill="#ef4444"
            stroke="#0f172a"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        )}
      </g>

      {/* Clapping Left & Right Paws / Wings */}
      <g className="animate-clap-left">
        <ellipse
          cx="38"
          cy="90"
          rx="11"
          ry="7.5"
          transform="rotate(20 38 90)"
          fill={animal.pawColor}
          stroke="#0f172a"
          strokeWidth="2.2"
        />
      </g>

      <g className="animate-clap-right">
        <ellipse
          cx="82"
          cy="90"
          rx="11"
          ry="7.5"
          transform="rotate(-20 82 90)"
          fill={animal.pawColor}
          stroke="#0f172a"
          strokeWidth="2.2"
        />
      </g>

      {/* Clap Impact Sparks at Chest Center */}
      <g className="animate-clap-spark">
        <line x1="60" y1="69" x2="60" y2="75" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="50" y1="73" x2="54" y2="78" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="70" y1="73" x2="66" y2="78" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
};

export const WinClapAnimal: React.FC<WinClapAnimalProps> = ({ levelNumber }) => {
  const animal = getClapAnimalForLevel(levelNumber);

  return (
    <div className="flex flex-col items-center gap-1 shrink-0">
      <div className="relative w-[78px] h-[98px] min-[480px]:w-[86px] min-[480px]:h-[108px] rounded-2xl border-2 border-amber-400/90 shadow-lg overflow-hidden bg-slate-950 ring-2 ring-amber-400/25">
        {animal.useCatVideo ? (
          <video
            src={CLAP_CAT_VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover block"
          />
        ) : (
          <AnimatedClapAnimalSvg animal={animal} />
        )}

        <span className="absolute bottom-1 right-1 text-xs leading-none drop-shadow pointer-events-none">
          👏
        </span>
      </div>

      <span className="text-[10px] font-extrabold font-cartoon text-amber-300 tracking-wide uppercase">
        👏 {animal.name}
      </span>
    </div>
  );
};
