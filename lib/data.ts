// Centralized content for the clinic site.
// Photography sourced from Unsplash (free license). Swap src values for
// your own licensed clinic photography before going live.

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Specializations", href: "#specializations" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#appointment" },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export const services: Service[] = [
  {
    id: "rehabilitative",
    title: "Rehabilitative Physical Therapy",
    description:
      "Hands-on, individualized programs that restore strength, mobility, and confidence after injury or illness.",
    image:
      "https://images.unsplash.com/photo-1540205895360-4ad4cffb3aa8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "pediatric",
    title: "Pediatric Physical Therapy",
    description:
      "Playful, developmentally-minded care that helps children build strength, balance, and movement milestones.",
    image:
      "https://images.unsplash.com/photo-1645005512845-e6a21492ee29?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "geriatric",
    title: "Geriatric Physical Therapy",
    description:
      "Gentle, balance-focused therapy that helps older adults stay independent, steady, and active.",
    image:
      "https://images.unsplash.com/photo-1770012905139-713758ded6ec?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sports-injury",
    title: "Sports Injury Rehabilitation",
    description:
      "Performance-driven recovery plans that get athletes back to training, competing, and moving with power.",
    image:
      "https://images.unsplash.com/photo-1645005513713-9e2b92a687d3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "post-surgical",
    title: "Post-Surgical Recovery",
    description:
      "Structured, progressive rehabilitation that supports safe healing and a full return to daily life.",
    image:
      "https://images.unsplash.com/photo-1709880754472-be89c13abc52?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "pain-management",
    title: "Pain Management Therapy",
    description:
      "Evidence-based techniques that ease chronic and acute pain without relying on long-term medication.",
    image:
      "https://images.unsplash.com/photo-1754941622117-97957c5d669b?auto=format&fit=crop&w=1200&q=80",
  },
];

export type Specialization = {
  id: string;
  title: string;
  description: string;
  icon: "hand" | "bone" | "activity" | "target";
};

export const specializations: Specialization[] = [
  {
    id: "manual-therapy",
    title: "Manual Therapy",
    description:
      "Skilled, hands-on techniques that release tension, restore joint mobility, and ease pain at the source.",
    icon: "hand",
  },
  {
    id: "orthopedic",
    title: "Orthopedic Rehabilitation",
    description:
      "Targeted care for muscles, joints, and bones to rebuild strength after injury or surgery.",
    icon: "bone",
  },
  {
    id: "neuromuscular",
    title: "Neuromuscular Re-Education",
    description:
      "Retraining the connection between brain and muscle to improve balance, coordination, and control.",
    icon: "activity",
  },
  {
    id: "dry-needling",
    title: "Dry Needling",
    description:
      "Precise, targeted treatment of trigger points to relieve tight muscles and reduce chronic pain.",
    icon: "target",
  },
];

export type WhyChooseItem = {
  id: string;
  title: string;
  description: string;
  icon: "graduation" | "flask" | "cpu" | "heart";
};

export const whyChooseUs: WhyChooseItem[] = [
  {
    id: "trained",
    title: "Expertly Trained Therapists",
    description:
      "Our licensed clinicians bring years of specialized training across every stage of recovery.",
    icon: "graduation",
  },
  {
    id: "evidence",
    title: "Evidence-Based Treatment",
    description:
      "Every plan is grounded in current clinical research, not guesswork or one-size-fits-all routines.",
    icon: "flask",
  },
  {
    id: "equipment",
    title: "Modern Equipment",
    description:
      "We invest in up-to-date rehabilitation technology to support faster, safer progress.",
    icon: "cpu",
  },
  {
    id: "personalized",
    title: "Personalized Care Plans",
    description:
      "No two recoveries are the same, so no two treatment plans look the same either.",
    icon: "heart",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya Nair",
    role: "Knee Surgery Recovery",
    quote:
      "I walked in barely able to climb stairs and walked out three months later ready to run again. The team explained every step and never rushed my progress.",
    rating: 5,
    initials: "PN",
  },
  {
    id: "t2",
    name: "Daniel Cooper",
    role: "Marathon Runner",
    quote:
      "Their sports rehab program got me back to training faster than I expected, and smarter about how I move. I haven't had a repeat injury since.",
    rating: 5,
    initials: "DC",
  },
  {
    id: "t3",
    name: "Margaret Ellis",
    role: "Geriatric Care Patient",
    quote:
      "At 74, I was scared of losing my independence. My therapist treated me with so much patience and respect. I feel steadier on my feet than I have in years.",
    rating: 5,
    initials: "ME",
  },
  {
    id: "t4",
    name: "The Alvarez Family",
    role: "Pediatric Therapy",
    quote:
      "Our son actually looks forward to his sessions. The therapists turned hard work into something that feels like play, and his progress speaks for itself.",
    rating: 5,
    initials: "AF",
  },
  {
    id: "t5",
    name: "Robert Kim",
    role: "Chronic Back Pain",
    quote:
      "Years of pain and I'd tried everything. Dry needling and manual therapy here finally gave me lasting relief, not just a temporary fix.",
    rating: 5,
    initials: "RK",
  },
  {
    id: "t6",
    name: "Sarah Whitfield",
    role: "Post-Surgical Recovery",
    quote:
      "Compassionate, organized, and genuinely invested in my recovery. I always felt like a person here, never just an appointment slot.",
    rating: 5,
    initials: "SW",
  },
];

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
};

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1648638810948-f3bf2cccdde9?auto=format&fit=crop&w=1000&q=80",
    alt: "Therapist and patient shaking hands after a consultation",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1617952986600-802f965dcdbc?auto=format&fit=crop&w=1000&q=80",
    alt: "Ankle and foot rehabilitation exercise on a treatment table",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1645005512964-5057008b4425?auto=format&fit=crop&w=1000&q=80",
    alt: "Mobility exercise using a resistance bar in the clinic gym",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1645005512914-c053ce912e43?auto=format&fit=crop&w=1000&q=80",
    alt: "Strength training session with light dumbbells",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1764314138160-5f04f4a50dae?auto=format&fit=crop&w=1000&q=80",
    alt: "Therapist supporting a patient during a balance assessment",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1709880754445-8ffbd7e6ab3a?auto=format&fit=crop&w=1000&q=80",
    alt: "Patient and therapist reviewing a recovery milestone together",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1754941622136-6664a3f50b2e?auto=format&fit=crop&w=1000&q=80",
    alt: "Targeted pain-relief therapy device used on a patient's knee",
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1630226040750-d934f017f0e4?auto=format&fit=crop&w=1000&q=80",
    alt: "Clean, modern treatment room inside the clinic",
  },
];

export type Stat = {
  id: string;
  label: string;
  value: number;
  suffix: string;
};

export const stats: Stat[] = [
  { id: "patients", label: "Patients Treated", value: 12500, suffix: "+" },
  { id: "years", label: "Years of Experience", value: 18, suffix: "+" },
  { id: "success", label: "Recovery Success Rate", value: 96, suffix: "%" },
];

export const serviceOptions: string[] = [
  "Rehabilitative Physical Therapy",
  "Pediatric Physical Therapy",
  "Geriatric Physical Therapy",
  "Sports Injury Rehabilitation",
  "Post-Surgical Recovery",
  "Pain Management Therapy",
  "Not sure yet",
];

export const clinicInfo = {
  name: "VitalCore Physical Therapy",
  address: "482 Wellness Avenue, Suite 200, Springfield, IL 62704",
  phone: "+1 (217) 555-0148",
  email: "hello@vitalcoretherapy.com",
  mapEmbedSrc:
    "https://www.google.com/maps?q=482+Wellness+Avenue+Springfield+IL&output=embed",
  hours: [
    { day: "Monday – Friday", time: "7:00 AM – 7:00 PM" },
    { day: "Saturday", time: "8:00 AM – 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
};
