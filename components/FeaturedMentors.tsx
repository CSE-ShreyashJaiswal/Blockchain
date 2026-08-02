import { ArrowRight } from "lucide-react";
import MentorCard, { type MentorData } from "./MentorCard";

const mentors: MentorData[] = [
  {
    name: "Sarah Chen",
    title: "Senior React Engineer @ Meta",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarahchen",
    skills: ["React", "TypeScript", "Next.js"],
    rating: 4.9,
    reviews: 234,
    price: 75,
    sessions: 890,
  },
  {
    name: "James Rodriguez",
    title: "ML Lead @ Google DeepMind",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jamesrodriguez",
    skills: ["Python", "TensorFlow", "AI/ML"],
    rating: 4.8,
    reviews: 187,
    price: 120,
    sessions: 650,
  },
  {
    name: "Priya Sharma",
    title: "Design Director @ Figma",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priyasharma",
    skills: ["UI/UX", "Figma", "Design Systems"],
    rating: 5.0,
    reviews: 312,
    price: 90,
    sessions: 1200,
  },
  {
    name: "Alex Thompson",
    title: "CTO & Startup Advisor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alexthompson",
    skills: ["Startup", "Product", "Leadership"],
    rating: 4.9,
    reviews: 156,
    price: 150,
    sessions: 420,
  },
  {
    name: "Maya Patel",
    title: "Data Science Lead @ Spotify",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mayapatel",
    skills: ["Data Science", "SQL", "Python"],
    rating: 4.7,
    reviews: 203,
    price: 85,
    sessions: 780,
  },
  {
    name: "David Kim",
    title: "iOS Architect @ Apple",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=davidkim",
    skills: ["Swift", "iOS", "SwiftUI"],
    rating: 4.8,
    reviews: 145,
    price: 110,
    sessions: 530,
  },
];

export default function FeaturedMentors() {
  return (
    <section id="mentors" className="py-24 md:py-32 px-6 bg-surface-alt">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
          <div>
            <span className="inline-block text-sm font-semibold text-primary bg-primary/5 px-4 py-1.5 rounded-full mb-4">
              Top Rated
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-heading mb-3">
              Featured Mentors
            </h2>
            <p className="text-lg text-body-light max-w-xl">
              Learn from industry leaders at top tech companies. Hand-picked for
              their expertise and teaching ability.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary font-semibold mt-6 md:mt-0 hover:gap-3 transition-all group"
          >
            View all mentors
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mentor Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map((mentor) => (
            <MentorCard key={mentor.name} mentor={mentor} />
          ))}
        </div>
      </div>
    </section>
  );
}
