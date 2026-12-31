export type Worker = {
  id: string;
  name: string;
  category: LaunchCategory;
  locality: LaunchLocality;
  years: number;
  rating: number;
  ratingCount: number;
  available: boolean;
  availableNow?: boolean;
  verified: boolean;
  status?: "approved" | "pending" | "blocked";
  photo?: string;
  about: string;
};

export const launchLocalities = [
  "mankhurd-west",
  "mankhurd-east",
  "mandala",
  "lallubhai-compound",
  "shivaji-nagar",
  "govandi",
  "baiganwadi",
  "cheeta-camp",
] as const;

export type LaunchLocality = (typeof launchLocalities)[number];

export const categories = [
  "plumber",
  "electrician",
  "welder",
  "carpenter",
  "painter",
  "mason",
  "ac-repair",
  "house-helper",
  "labour",
  "shifting",
  "other",
] as const;

export type LaunchCategory = (typeof categories)[number];

export type SampleReview = {
  id: string;
  workerId: string;
  name: string;
  rating: number;
  comment: string;
  photo?: string;
  timeAgo: string;
};

export const mockWorkers: Worker[] = [
  {
    id: "1",
    name: "Ramesh Shaikh",
    category: "plumber",
    locality: "mankhurd-east",
    years: 8,
    rating: 4.8,
    ratingCount: 23,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    photo: "/images/ramesh-shaikh.jpg",
    about:
      "Experienced plumber with 8 years of experience. Skilled in tap repair, pipe fitting, leaks, and bathroom work.",
  },
  {
    id: "2",
    name: "Sunita Devi",
    category: "house-helper",
    locality: "mankhurd-west",
    years: 5,
    rating: 4.7,
    ratingCount: 95,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    photo: "/images/sunita-devi.jpg",
    about:
      "Reliable home helper for daily cleaning, kitchen support, and household chores across Mankhurd West.",
  },
  {
    id: "3",
    name: "Amit Kumar",
    category: "electrician",
    locality: "mandala",
    years: 6,
    rating: 4.6,
    ratingCount: 18,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    photo: "/images/amit-kumar.jpg",
    about:
      "Handles home wiring, switches, fans, lights, MCB fixes, and common electrical repairs safely.",
  },
  {
    id: "4",
    name: "Imran Khan",
    category: "welder",
    locality: "lallubhai-compound",
    years: 7,
    rating: 4.9,
    ratingCount: 11,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    about:
      "Gate, window grill, shutter, and custom steel welding work done neatly on site.",
  },
  {
    id: "5",
    name: "Rajesh Yadav",
    category: "carpenter",
    locality: "shivaji-nagar",
    years: 4,
    rating: 4.5,
    ratingCount: 8,
    available: false,
    verified: true,
    status: "approved",
    about:
      "Furniture repair, door locks, hinges, wooden shelves, and modular fitting work.",
  },
  {
    id: "6",
    name: "Deepak Patil",
    category: "painter",
    locality: "govandi",
    years: 9,
    rating: 4.8,
    ratingCount: 31,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    about:
      "Interior and exterior house painting, putty work, waterproofing, and neat finishing.",
  },
  {
    id: "7",
    name: "Salim Ansari",
    category: "mason",
    locality: "baiganwadi",
    years: 3,
    rating: 0,
    ratingCount: 1,
    available: true,
    verified: false,
    status: "approved",
    about: "Small masonry, plaster patching, and tile repair jobs.",
  },
  {
    id: "8",
    name: "Vijay More",
    category: "ac-repair",
    locality: "cheeta-camp",
    years: 5,
    rating: 4.4,
    ratingCount: 6,
    available: false,
    verified: true,
    status: "approved",
    about: "Split and window AC servicing, gas refill, installation, and troubleshooting.",
  },
  {
    id: "9",
    name: "Farhan Shaikh",
    category: "labour",
    locality: "mankhurd-east",
    years: 2,
    rating: 0,
    ratingCount: 0,
    available: true,
    verified: false,
    status: "approved",
    about: "General helper for loading, unloading, and site assistance.",
  },
  {
    id: "10",
    name: "Mahesh Jadhav",
    category: "shifting",
    locality: "mandala",
    years: 4,
    rating: 4.6,
    ratingCount: 9,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    about: "Careful packing, loading, and local house shifting assistance.",
  },
  {
    id: "11",
    name: "Arif Sheikh",
    category: "plumber",
    locality: "govandi",
    years: 10,
    rating: 4.7,
    ratingCount: 17,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    photo: "/images/amit-kumar.jpg",
    about: "Pipe fitting, tank cleaning, bathroom repair, and leak detection specialist.",
  },
  {
    id: "12",
    name: "Sanjay Patel",
    category: "plumber",
    locality: "mankhurd-west",
    years: 7,
    rating: 4.6,
    ratingCount: 14,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    about: "Tap replacement, drainage cleaning, and kitchen sink plumbing.",
  },
  {
    id: "13",
    name: "Vikram Singh",
    category: "plumber",
    locality: "lallubhai-compound",
    years: 10,
    rating: 4.9,
    ratingCount: 29,
    available: true,
    availableNow: true,
    verified: true,
    status: "approved",
    photo: "/images/ramesh-shaikh.jpg",
    about: "Complete bathroom plumbing, geyser line fitting, and urgent leak repairs.",
  },
  {
    id: "14",
    name: "Suresh Naik",
    category: "electrician",
    locality: "baiganwadi",
    years: 1,
    rating: 0,
    ratingCount: 2,
    available: true,
    verified: false,
    status: "approved",
    about: "Basic electrical fitting, tube lights, and socket repair support.",
  },
  {
    id: "15",
    name: "Nitin Kamble",
    category: "plumber",
    locality: "shivaji-nagar",
    years: 5,
    rating: 4.5,
    ratingCount: 10,
    available: false,
    verified: true,
    status: "approved",
    about: "Residential water line fitting, flush tank repair, and motor connections.",
  },
];

export const mockReviews: SampleReview[] = [
  {
    id: "rev-1",
    workerId: "1",
    name: "Priya Sharma",
    rating: 5,
    comment: "Very reliable, professional and on time.",
    photo: "/images/priya-sharma.jpg",
    timeAgo: "2 days ago",
  },
  {
    id: "rev-2",
    workerId: "1",
    name: "Amit Patel",
    rating: 5,
    comment: "Good work, polite behaviour and fair price.",
    timeAgo: "1 week ago",
  },
  {
    id: "rev-3",
    workerId: "2",
    name: "Neha Desai",
    rating: 5,
    comment: "Always punctual and very neat with household work.",
    timeAgo: "3 days ago",
  },
  {
    id: "rev-4",
    workerId: "3",
    name: "Rohan Joshi",
    rating: 4,
    comment: "Fixed our fan and switchboard quickly.",
    timeAgo: "5 days ago",
  },
];

export type ActivityItem = {
  workerId: string;
  contactedAt: string;
  ratedAt?: string;
};

export const mockActivity: ActivityItem[] = [
  { workerId: "1", contactedAt: "2026-12-20T10:30:00+05:30" },
  {
    workerId: "2",
    contactedAt: "2026-12-18T16:15:00+05:30",
    ratedAt: "2026-12-19T09:00:00+05:30",
  },
  { workerId: "3", contactedAt: "2026-12-15T14:20:00+05:30" },
];

export function findMockWorker(id: string): Worker | undefined {
  const exact = mockWorkers.find((w) => w.id === id);
  if (exact) return exact;
  if (id === "ramesh") return mockWorkers[0];
  if (id === "sunita") return mockWorkers[1];
  if (id === "amit") return mockWorkers[2];
  return mockWorkers.find((w) =>
    w.name.toLowerCase().startsWith(id.toLowerCase())
  );
}
