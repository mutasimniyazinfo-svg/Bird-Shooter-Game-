import React from 'react';
import clapDogImg from '../assets/images/clap_dog_real_1797068396712.jpg';
import clapPandaImg from '../assets/images/clap_panda_real_1797068396653.jpg';
import clapMonkeyImg from '../assets/images/clap_monkey_real_1797068396886.jpg';
import clapBunnyImg from '../assets/images/clap_bunny_real_1797068395497.jpg';
import clapTigerImg from '../assets/images/clap_tiger_real_1797068397419.jpg';
import clapFoxImg from '../assets/images/clap_fox_real_1797068397647.jpg';

interface WinClapAnimalProps {
  levelNumber: number;
}

interface RealClapAnimal {
  id: string;
  name: string;
  videoSrc?: string;
  imageSrc?: string;
}

const CLAP_CAT_VIDEO_SRC = '/assets/aistudio/VID-20261201-WA0009_ba4964db.mp4';

const REAL_CLAP_ANIMALS: RealClapAnimal[] = [
  {
    id: 'black_cat',
    name: 'Clapping Cat',
    videoSrc: CLAP_CAT_VIDEO_SRC
  },
  {
    id: 'golden_dog',
    name: 'Clapping Dog',
    imageSrc: clapDogImg
  },
  {
    id: 'giant_panda',
    name: 'Clapping Panda',
    imageSrc: clapPandaImg
  },
  {
    id: 'baby_monkey',
    name: 'Clapping Monkey',
    imageSrc: clapMonkeyImg
  },
  {
    id: 'white_bunny',
    name: 'Clapping Bunny',
    imageSrc: clapBunnyImg
  },
  {
    id: 'tiger_cub',
    name: 'Clapping Tiger',
    imageSrc: clapTigerImg
  },
  {
    id: 'red_fox',
    name: 'Clapping Fox',
    imageSrc: clapFoxImg
  }
];

export const getClapAnimalForLevel = (levelNumber: number): RealClapAnimal => {
  const index = Math.abs(levelNumber - 1) % REAL_CLAP_ANIMALS.length;
  return REAL_CLAP_ANIMALS[index];
};

export const WinClapAnimal: React.FC<WinClapAnimalProps> = ({ levelNumber }) => {
  const animal = getClapAnimalForLevel(levelNumber);

  return (
    <div className="flex flex-col items-center gap-1 shrink-0">
      <div className="relative w-[124px] h-[168px] min-[480px]:w-[142px] min-[480px]:h-[190px] sm:w-[172px] sm:h-[232px] rounded-2xl border-2 border-amber-400 shadow-2xl overflow-hidden bg-slate-950 ring-2 ring-amber-400/35">
        {animal.videoSrc ? (
          <video
            src={animal.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover block"
          />
        ) : (
          <img
            src={animal.imageSrc}
            alt={animal.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover block animate-clap-photo"
          />
        )}

        <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-slate-950/75 border border-amber-400/60 text-xs leading-none shadow-md pointer-events-none animate-clap-spark">
          👏
        </div>
      </div>

      <span className="text-[11px] font-extrabold font-cartoon text-amber-300 tracking-wide uppercase">
        👏 {animal.name}
      </span>
    </div>
  );
};
