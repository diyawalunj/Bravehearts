export interface HeroFrame {
  id: string;
  index: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition: string;
}

export interface PlaybookStep {
  number: string;
  title: string;
  body: string;
}

export interface Partner {
  id: string;
  name: string;
  type: string;
  location: string;
  description: string;
}

export interface TeamMember {
  id: string;
  index: string;
  name: string;
  photo: string;
}

export const CLUB_INFO = {
  name: 'Bravehearts Run Club',
  shortName: 'Bravehearts',
  handle: '@bravehearts_runclub',
  email: 'brc.inquiries@gmail.com',
  emailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=brc.inquiries@gmail.com',
  instagramUrl: 'https://www.instagram.com/bravehearts_runclub/',
  whatsappUrl: 'https://chat.whatsapp.com/D3NZvO5GzpT0VDVkTIVG6F?s=cl&p=a&ilr=1&amv=0',
  logoSrc: '/assets/brc-logo.jpg',
  city: 'Nashik, Maharashtra',
  cityShort: 'Nashik, MH',
};

export const HERO_FRAMES: HeroFrame[] = [
  {
    id: 'court-banner',
    index: '01',
    src: '/src/assets/images/brc_hero_02_court_banner.jpg',
    alt: 'Five Bravehearts Run Club leads standing under the hoop with the BRC banner',
    caption: 'Team BRC',
    objectPosition: 'object-[50%_46%]',
  },
  {
    id: 'car-flag',
    index: '02',
    src: '/src/assets/images/brc_hero_09_car_flag.jpg',
    alt: 'Bravehearts Run Club founding friends posing with the BRC banner on a car',
    caption: 'Day Ones',
    objectPosition: 'object-[50%_42%]',
  },
  {
    id: 'banner-crowd',
    index: '03',
    src: '/src/assets/images/brc_hero_01_banner_crowd.jpg',
    alt: 'Bravehearts Run Club crew and crowd holding the Bravehearts banner',
    caption: 'The Community',
    objectPosition: 'object-[50%_38%]',
  },
  {
    id: 'briefing',
    index: '04',
    src: '/src/assets/images/brc_hero_03_briefing.jpg',
    alt: 'Bravehearts Run Club crew briefing runners before the start',
    caption: 'Race Morning',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'highfive',
    index: '05',
    src: '/src/assets/images/brc_hero_04_highfive.jpg',
    alt: 'Bravehearts Run Club runner giving a high-five during a 10K run',
    caption: 'High-Five Miles',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'squad-lawn',
    index: '06',
    src: '/src/assets/images/brc_hero_05_squad_lawn.jpg',
    alt: 'Bravehearts Run Club group photo holding the Indian flag on the lawn',
    caption: 'The Squad',
    objectPosition: 'object-[50%_42%]',
  },
  {
    id: 'tee',
    index: '07',
    src: '/src/assets/images/brc_hero_06_tee.jpg',
    alt: 'Back view of a Bravehearts Run Club tee before a run',
    caption: 'BRC Crew',
    objectPosition: 'object-[50%_40%]',
  },
  {
    id: 'squad-flag',
    index: '08',
    src: '/src/assets/images/brc_hero_07_squad_flag.jpg',
    alt: 'Bravehearts Run Club morning group photo with the Indian flag',
    caption: 'Sunday Morning',
    objectPosition: 'object-[50%_44%]',
  },
  {
    id: 'park-crew',
    index: '09',
    src: '/src/assets/images/brc_hero_08_park_crew.jpg',
    alt: 'Bravehearts Run Club friends hanging out outdoors after a run',
    caption: 'After the Run',
    objectPosition: 'object-[50%_62%]',
  },
];

export const MARQUEE_ITEMS = [
  'BRAVEHEARTS',
  'SINCE 2025',
  '50+ EVENTS',
  'FREE FOR EVERYONE',
  'NASHIK, MH',
  'STAY FOR THE PEOPLE',
];

export const PLAYBOOK_STEPS: PlaybookStep[] = [
  {
    number: '01',
    title: 'Show up',
    body: 'Show up at the start location at the mentioned time. No registration required. Our weekly Bravehearts runs are always free.',
  },
  {
    number: '02',
    title: 'Run 5K',
    body: "Run 5K at your own pace. Doesn't matter if you're fast or slow.",
  },
  {
    number: '03',
    title: 'Play',
    body: 'Play games with the rest of the Bravehearts crew after the run. Relay, tug of war, football, kho-kho, etc.',
  },
  {
    number: '04',
    title: 'Afters',
    body: 'Afters are where Bravehearts really happens. Bond with your friends over coffee (sometimes even beer xD).',
  },
];

export const POINTS_TO_NOTE: string[] = [
  'When people hear the word "club" they think there\'s a "membership" and a fee involved. There\'s nothing of that sort at Bravehearts. It\'s free and open to everyone. Just show up. Attend whenever you want to, it\'s super chill.',
  "You don't have to attend every activity. If you just want to come for the run then do that. If you just want to come for the afters, you're free to do so.",
  "You don't need to come with someone. Most people come alone their first time and leave with new friends.",
  "There's no pressure to keep a pace, hit a time, or finish strong. Hell you don't even need to run. You can just walk too.",
  'Other than our normal runs, Bravehearts also keeps classes, workshops and events from time to time. These are usually paid.',
];

export const CLUB_PARTNERS: Partner[] = [
  {
    id: 'decathlon-nashik',
    name: 'Decathlon Sports',
    type: 'Space & Gear',
    location: 'Nashik, MH',
    description: 'Gathering spaces and gear support for our local runs.',
  },
  {
    id: 'next-lap',
    name: 'Next Lap',
    type: 'Platform',
    location: 'India',
    description: 'Connecting the club and keeping run logistics simple.',
  },
  {
    id: 'healthrx',
    name: 'HealthRx Fitness Club',
    type: 'Strength & Recovery',
    location: 'Nashik, MH',
    description: 'Strength, mobility, and recovery support for runners.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'siddharth-valhe',
    index: '01',
    name: 'Siddharth Valhe',
    photo: '/src/assets/images/team_siddharth_valhe.png',
  },
  {
    id: 'yash-patil',
    index: '02',
    name: 'Yash Patil',
    photo: '/src/assets/images/team_yash_patil.jpg',
  },
  {
    id: 'vivek-patil',
    index: '03',
    name: 'Vivek Patil',
    photo: '/src/assets/images/team_vivek_patil.jpg',
  },
  {
    id: 'piyush-musale',
    index: '04',
    name: 'Piyush Musale',
    photo: '/src/assets/images/team_piyush_musale.png',
  },
  {
    id: 'sonu-verma',
    index: '05',
    name: 'Sonu Verma',
    photo: '/src/assets/images/team_sonu_verma.jpg',
  },
];
