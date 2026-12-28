export interface Facility {
  id: string;
  title: string;
  description: string;
  icon: "user" | "salad" | "scale" | "shower" | "locker" | "users";
  haloBg: string;
  offsetClass?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  image: string;
  bgColor: string;
  ringColor: string;
  textColor: string;
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
  image: string;
  isCutout?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  bgColor: string;
  accentColor: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  image?: string;
}

export const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "TRAINERS", href: "#trainers" },
  { label: "BLOG", href: "#blog" },
  { label: "CONTACT", href: "#contact" },
];

export const FACILITIES: Facility[] = [
  {
    id: "one-on-one-trainer",
    title: "1 - 1 Trainer",
    description:
      "Personalized training tailored to your goals, with full attention from a certified expert to maximize results.",
    icon: "user",
    haloBg: "#e9e6f4",
    offsetClass: "lg:mt-0",
  },
  {
    id: "nutrition-plan",
    title: "Nutrition Plan",
    description:
      "Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets.",
    icon: "salad",
    haloBg: "#e0eee9",
    offsetClass: "lg:mt-4",
  },
  {
    id: "exclusive-instruments",
    title: "Exclusive Instruments",
    description:
      "Fully equipped with the latest smart technology to deliver precise, high-quality output and results.",
    icon: "scale",
    haloBg: "#fef4dc",
    offsetClass: "lg:mt-8",
  },
  {
    id: "shower-facility",
    title: "Shower Facility",
    description:
      "Clean, private, and fully equipped showers with hot water and premium amenities for your comfort.",
    icon: "shower",
    haloBg: "#e2f4fa",
    offsetClass: "lg:mt-0",
  },
  {
    id: "personal-locker",
    title: "Personal Locker",
    description:
      "Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.",
    icon: "locker",
    haloBg: "#f9e6e9",
    offsetClass: "lg:mt-4",
  },
  {
    id: "fitness-community",
    title: "Fitness Community",
    description:
      "A motivating global fitness community with expert trainers, group workouts, and modern facilities.",
    icon: "users",
    haloBg: "#ebedf2",
    offsetClass: "lg:mt-8",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "personal-training",
    title: "Personal Training",
    summary:
      "Custom strength, fat-loss, and mobility plans crafted around your body, schedule, and goals.",
    details: [
      "1-on-1 weekly form coaching & progression reviews",
      "Tailored strength and hypertrophy blocks",
      "Direct check-ins with your assigned coach",
    ],
    image: "/images/svc-training.jpg",
    bgColor: "#E1F6B6",
    ringColor: "#ECFAD0",
    textColor: "#253015",
  },
  {
    id: "fitness-tracking",
    title: "Fitness Tracking",
    summary:
      "Smart wearable syncing with live heart-rate zones, VO2 trends, and monthly body composition insights.",
    details: [
      "Real-time heart-rate and recovery score monitoring",
      "Monthly DEXA-style body composition checkups",
      "Visual milestone dashboard for every training cycle",
    ],
    image: "/images/svc-tracking.jpg",
    bgColor: "#BDE0EC",
    ringColor: "#D6ECF4",
    textColor: "#162B35",
  },
  {
    id: "meditation-classes",
    title: "Meditation Classes",
    summary:
      "Restore mental clarity and breath control inside our sunlit acoustic yoga and mindfulness sanctuary.",
    details: [
      "Daily breathwork and restorative flow sessions",
      "Stress reduction programs for busy schedules",
      "Evening sound-bath and sleep recovery classes",
    ],
    image: "/images/svc-yoga.jpg",
    bgColor: "#E3B8FA",
    ringColor: "#EFD4FC",
    textColor: "#2D183C",
  },
  {
    id: "nutrition-coaching",
    title: "Nutrition Coaching",
    summary:
      "Practical macro guidance and sustainable meal prep habits designed to fuel performance without crash diets.",
    details: [
      "Personalized calorie and protein targets",
      "Flexible weekly meal templates you enjoy",
      "Hydration and supplement timing guidance",
    ],
    image: "/images/svc-nutrition.jpg",
    bgColor: "#FFC3C6",
    ringColor: "#FFDADC",
    textColor: "#3D181B",
  },
];

export const CLUB_GALLERY = [
  {
    src: "/images/club-1.jpg",
    alt: "Minimalist luxury squat racks and natural daylight gym floor",
    label: "Strength Studio",
  },
  {
    src: "/images/club-2.jpg",
    alt: "Bright glass-walled cardio and stretching zone",
    label: "Cardio Deck",
  },
  {
    src: "/images/club-3.jpg",
    alt: "Focused barbell strength training under dramatic studio lighting",
    label: "Barbell Zone",
  },
  {
    src: "/images/club-4.jpg",
    alt: "Partner kettlebell conditioning inside modern fitness club",
    label: "Functional Turf",
  },
];

export const TRAINERS: TrainerItem[] = [
  {
    id: "alex-mercer",
    name: "Alex Mercer",
    role: "Strength Coach",
    experience: "9+ Years Experience",
    specialty: "Olympic Lifting & Hypertrophy",
    bio: "NSCA-certified coach helping beginners and competitive athletes build durable strength with clean technique.",
    image: "/images/trainer-1.jpg",
    isCutout: false,
  },
  {
    id: "maya-lin",
    name: "Maya Lin",
    role: "HIIT & Mobility",
    experience: "7+ Years Experience",
    specialty: "Metabolic Conditioning & Flow",
    bio: "Blends athletic intervals with targeted mobility sequences so members move faster, stronger, and pain-free.",
    image: "/images/trainer-2.jpg",
    isCutout: true,
  },
  {
    id: "daniel-cruz",
    name: "Daniel Cruz",
    role: "Physique Trainer",
    experience: "8+ Years Experience",
    specialty: "Body Recomposition & Core",
    bio: "Known for structured progressive blocks and practical nutrition pairing that deliver measurable transformations.",
    image: "/images/trainer-3.jpg",
    isCutout: true,
  },
  {
    id: "liam-brooks",
    name: "Liam Brooks",
    role: "Athletic Coach",
    experience: "10+ Years Experience",
    specialty: "Endurance & Functional Power",
    bio: "Former collegiate runner coaching everyday athletes to crush endurance goals without burnout or injury.",
    image: "/images/trainer-4.jpg",
    isCutout: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "James Wilson",
    role: "Product Designer",
    quote:
      "The coaching energy at FITNEX completely changed my consistency. In just four months I dropped fat, gained real strength, and look forward to every morning session.",
    rating: 5,
    avatar: "/images/avatar-1.jpg",
    bgColor: "#FFCDD2",
    accentColor: "#B74B58",
  },
  {
    id: "t-2",
    name: "Priya Patel",
    role: "Marathon Runner",
    quote:
      "Combining strength blocks with mobility recovery shaved 12 minutes off my half-marathon pace. The coaches genuinely care about your long-term progress.",
    rating: 5,
    avatar: "/images/avatar-2.jpg",
    bgColor: "#FFE8B8",
    accentColor: "#9A6E1F",
  },
  {
    id: "t-3",
    name: "David Rogers",
    role: "Verified Member",
    quote:
      "Clean modern spaces, zero wait for racks, and a supportive community that keeps you accountable. Joining this club was easily the best investment in my health.",
    rating: 5,
    avatar: "/images/avatar-3.jpg",
    bgColor: "#B7EAD0",
    accentColor: "#1F6E4A",
  },
];

export const BLOG_HERO: BlogArticle = {
  id: "home-gym-machines",
  category: "Home Workouts",
  title: "BEST FULL-BODY HOME GYM MACHINES",
  excerpt:
    "Compare compact all-in-one cable stations, adjustable dumbbells, and rowing setups designed to bring club-level strength training home.",
  readTime: "6 min read",
  image: "/images/blog-hero.jpg",
};

export const BLOG_RUNNING_LINKS = [
  {
    id: "run-1",
    title: "5-Week Beginner Running Schedule for Busy Professionals",
    category: "Running",
    readTime: "4 min read",
  },
  {
    id: "run-2",
    title: "Proper Footwear & Stride Warmups to Prevent Knee Pain",
    category: "Mobility",
    readTime: "5 min read",
  },
];

export const BLOG_TAGS = [
  "Strength Training",
  "Weight Lifting",
  "Yoga & Flow",
  "Fitness",
  "Full Body",
  "Diet",
  "Cardio",
  "Healthy Food",
];

export const BLOG_ARTICLES_MAP: Record<string, BlogArticle> = {
  "home-gym-machines": BLOG_HERO,
  "run-1": {
    id: "run-1",
    category: "Running",
    title: "5-Week Beginner Running Schedule for Busy Professionals",
    excerpt:
      "Start with alternating walk-jog intervals three days a week, gradually extending aerobic volume while keeping effort conversational.",
    readTime: "4 min read",
  },
  "run-2": {
    id: "run-2",
    category: "Mobility",
    title: "Proper Footwear & Stride Warmups to Prevent Knee Pain",
    excerpt:
      "Pair dynamic hip-flexor activation with a supportive neutral shoe rotation to build durable joints from your very first kilometer.",
    readTime: "5 min read",
  },
  "overcoming-laziness": {
    id: "overcoming-laziness",
    category: "Mindset",
    title: "OVERCOMING LAZINESS IN SPORTS",
    excerpt:
      "Motivation fades quickly, so build frictionless pre-workout cues: pack your bag the night before, commit to 10 minutes, and track streaks.",
    readTime: "5 min read",
  },
  "core-pilates": {
    id: "core-pilates",
    category: "Pilates",
    title: "CORE TRANSFORMATION: 15-MINUTE PILATES FLOW",
    excerpt:
      "Slow controlled breathwork paired with deep transverse-abdominal holds strengthens posture, balance, and lower-back resilience.",
    readTime: "4 min read",
  },
};
