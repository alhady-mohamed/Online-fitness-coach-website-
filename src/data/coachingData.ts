/**
 * Central domain data for Vanguard Performance Coaching.
 * Contains typed training programs, verified transformation case studies,
 * coach credentials, and stat metrics.
 */

export interface TrainingProgram {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  cadence: string;
  monthlyPrice: number;
  quarterlyPrice: number;
  image: string;
  imageAlt: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface TransformationCase {
  id: string;
  clientName: string;
  roleAndLocation: string;
  programUsed: string;
  timeframe: string;
  primaryMetric: string;
  secondaryMetric: string;
  beforeSummary: string;
  afterSummary: string;
  quote: string;
  rating: number;
}

export interface TrustStat {
  id: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  context: string;
}

export const TRUST_STATS: TrustStat[] = [
  {
    id: 'clients',
    target: 1450,
    suffix: '+',
    label: 'Clients Coached',
    context: '12-week minimum structured protocols',
  },
  {
    id: 'success',
    target: 96.4,
    decimals: 1,
    suffix: '%',
    label: 'Goal Completion Rate',
    context: 'Verified across 90-day progress audits',
  },
  {
    id: 'experience',
    target: 12,
    suffix: ' Yrs',
    label: 'Coaching Experience',
    context: 'NSCA-CSCS & Precision Nutrition Level 2',
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'strength-conditioning',
    index: '01',
    title: 'Strength & Conditioning',
    subtitle: 'Barbell Force & Work Capacity',
    cadence: '12 Weeks · 4 Sessions / Wk',
    monthlyPrice: 249,
    quarterlyPrice: 215,
    image: '/src/assets/images/program_strength_1794858911098.jpg',
    imageAlt: 'Competition calibrated barbell plates loaded in a dark strength training rack',
    description:
      'Build measurable compound strength across squat, deadlift, and press progressions while raising anaerobic threshold on turf and erg intervals.',
    deliverables: [
      'Periodized 4-day barbell & sled progression',
      'Bi-weekly barbell velocity & form breakdown',
      'Mobility prep tailored to joint mechanics',
    ],
  },
  {
    id: 'weight-loss',
    index: '02',
    title: 'Weight Loss & Metabolic Reset',
    subtitle: 'Sustainable Fat Loss Without Crash Diets',
    cadence: '12 Weeks · 3–4 Sessions / Wk',
    monthlyPrice: 199,
    quarterlyPrice: 169,
    image: '/src/assets/images/program_conditioning_1794858911478.jpg',
    imageAlt: 'Athlete pushing a weighted conditioning sled across dark turf floor',
    description:
      'Preserve lean muscle tissue while stripping stubborn body fat through calibrated calorie targets, protein pacing, and high-output metabolic blocks.',
    deliverables: [
      'Custom macro & step targets adjusted weekly',
      '30–45 minute metabolic resistance circuits',
      'Travel & dining-out nutrition playbook',
    ],
  },
  {
    id: 'muscle-building',
    index: '03',
    title: 'Muscle Building & Hypertrophy',
    subtitle: 'Structured Volume & Symmetry',
    cadence: '16 Weeks · 4–5 Sessions / Wk',
    monthlyPrice: 229,
    quarterlyPrice: 195,
    image: '/src/assets/images/program_hypertrophy_1794858911654.jpg',
    imageAlt: 'Precision knurled steel dumbbells lined on a dark matte rack',
    description:
      'Maximize lean tissue growth using mechanical tension tracking, progressive overload blocks, and recovery-synced volume landmarks.',
    deliverables: [
      'Upper/lower or push-pull-legs split custom fit',
      'Rep-by-rep RIR & tempo logging protocol',
      'Lean surplus nutrition with recovery tracking',
    ],
  },
  {
    id: 'online-coaching',
    index: '04',
    title: '1-on-1 Online Coaching',
    subtitle: 'Direct Private Access & Daily Accountability',
    cadence: 'Ongoing · Unlimited Check-Ins',
    monthlyPrice: 349,
    quarterlyPrice: 299,
    image: '/src/assets/images/coach_portrait_1794858910252.jpg',
    imageAlt: 'Coach Marcus Vance standing in a private performance facility',
    description:
      'Full concierge programming, nutrition periodization, and direct 24-hour video form feedback built around your schedule, travel, and equipment.',
    deliverables: [
      'Weekly 1-on-1 video strategy & metric review',
      '48-hour lifting video technique diagnostics',
      'Direct coach messaging & dynamic travel swaps',
    ],
    featured: true,
  },
];

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: 'daniel-chen',
    clientName: 'Daniel Chen',
    roleAndLocation: 'Product Director · San Francisco',
    programUsed: 'Weight Loss & Metabolic Reset',
    timeframe: '16 Weeks',
    primaryMetric: '-28 lbs Body Fat',
    secondaryMetric: '+65 lb Deadlift',
    beforeSummary: '214 lbs · 27% BF · Chronic lower-back stiffness from desk travel',
    afterSummary: '186 lbs · 14.5% BF · Pain-free 365 lb deadlift & steady energy',
    quote:
      'I had tried three meal plans before Vanguard. Having Marcus audit my lifting form weekly and adjust macros around client dinners turned fat loss into simple math.',
    rating: 5,
  },
  {
    id: 'sarah-keller',
    clientName: 'Sarah Keller',
    roleAndLocation: 'Emergency Physician · Austin',
    programUsed: 'Strength & Conditioning',
    timeframe: '20 Weeks',
    primaryMetric: '-19 lbs Fat Mass',
    secondaryMetric: '5 Strict Pull-Ups',
    beforeSummary: 'Irregular 12-hour hospital shifts · Zero consistent strength routine',
    afterSummary: '3x45m shift-synced sessions · First 5 unassisted strict pull-ups',
    quote:
      'Every session respected my shift recovery. Instead of burning me out with random circuits, my strength climbed every single month while my waist dropped three inches.',
    rating: 5,
  },
  {
    id: 'devon-brooks',
    clientName: 'Devon Brooks',
    roleAndLocation: 'Architect · Chicago',
    programUsed: 'Muscle Building & Hypertrophy',
    timeframe: '24 Weeks',
    primaryMetric: '+14 lbs Lean Mass',
    secondaryMetric: '225 lb Bench Press',
    beforeSummary: '161 lbs · Stalled plateau after years of unstructured gym splits',
    afterSummary: '175 lbs · 11.2% BF · Structured progressive overload across 4 mesocycles',
    quote:
      'Tracking RIR and tempo felt like turning the lights on in a dark room. Adding 14 pounds of lean tissue without sloppy bulk completely changed my frame.',
    rating: 5,
  },
  {
    id: 'elena-rostova',
    clientName: 'Elena Morales',
    roleAndLocation: 'Founder · Los Angeles',
    programUsed: '1-on-1 Online Coaching',
    timeframe: '14 Weeks',
    primaryMetric: '-22 lbs Total Weight',
    secondaryMetric: '-4.2 in Waistline',
    beforeSummary: 'High travel schedule · Skipping meals and relying on late-night takeout',
    afterSummary: 'Hotel-ready strength swaps · 10k daily step cadence & consistent sleep',
    quote:
      'Whether I was in London or home in LA, Marcus adapted my training block within hours. Zero guesswork, crisp accountability, and results I can keep.',
    rating: 5,
  },
];

export const HERO_IMAGE = '/src/assets/images/hero_gym_athlete_1794858909934.jpg';
export const COACH_IMAGE = '/src/assets/images/coach_portrait_1794858910252.jpg';
