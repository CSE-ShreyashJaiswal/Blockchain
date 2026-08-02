import { Check } from "lucide-react";

interface FeatureSectionProps {
  tag: string;
  title: string;
  description: string;
  features: string[];
  imageContent: React.ReactNode;
  reversed?: boolean;
}

export default function FeatureSection({
  tag,
  title,
  description,
  features,
  imageContent,
  reversed = false,
}: FeatureSectionProps) {
  return (
    <section className="py-24 md:py-32 px-6">
      <div
        className={`max-w-7xl mx-auto flex flex-col ${
          reversed ? "md:flex-row-reverse" : "md:flex-row"
        } items-center gap-12 md:gap-20`}
      >
        {/* Text Content */}
        <div className="flex-1">
          <span className="inline-block text-sm font-semibold text-primary bg-primary/5 px-4 py-1.5 rounded-full mb-4">
            {tag}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-heading mb-5 leading-tight">
            {title}
          </h2>
          <p className="text-lg text-body-light mb-8 leading-relaxed">
            {description}
          </p>
          <ul className="space-y-4">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-success" />
                </div>
                <span className="text-body">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image / Illustration Side */}
        <div className="flex-1 w-full">{imageContent}</div>
      </div>
    </section>
  );
}

/* ===== Mock UI Preview Components ===== */

export function SearchFilterPreview() {
  const skills = ["React", "Python", "UI/UX", "Data Science", "DevOps", "iOS"];
  return (
    <div className="bg-white rounded-3xl shadow-premium-lg border border-border-light p-6 card-hover">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 h-12 rounded-xl bg-surface-alt border border-border-light flex items-center px-4">
          <span className="text-body-light text-sm">Search by skill or name...</span>
        </div>
        <div className="h-12 px-5 rounded-xl bg-primary/5 border border-primary/20 flex items-center">
          <span className="text-primary text-sm font-medium">Filters</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {skills.map((s, i) => (
          <span
            key={s}
            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
              i < 2
                ? "bg-primary text-white"
                : "bg-surface-alt text-body-light border border-border-light"
            }`}
          >
            {s}
          </span>
        ))}
      </div>
      <div className="space-y-3">
        {[
          { name: "Sarah K.", skill: "React & Next.js", rating: "4.9", sessions: "120+", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah" },
          { name: "James L.", skill: "Python & AI/ML", rating: "4.8", sessions: "95+", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james" },
          { name: "Priya M.", skill: "UI/UX Design", rating: "5.0", sessions: "80+", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya" },
        ].map((mentor) => (
          <div
            key={mentor.name}
            className="flex items-center gap-3 p-3 rounded-xl bg-surface-alt hover:bg-primary/5 transition-colors cursor-pointer group"
          >
            <img
              src={mentor.avatar}
              alt={mentor.name}
              className="w-10 h-10 rounded-xl bg-white border border-border-light"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-heading truncate">{mentor.name}</p>
              <p className="text-xs text-body-light truncate">{mentor.skill} · {mentor.sessions} sessions</p>
            </div>
            <div className="flex items-center gap-1 mr-1">
              <span className="text-star text-xs">★</span>
              <span className="text-xs font-semibold text-heading">{mentor.rating}</span>
            </div>
            <div className="h-8 px-3 rounded-lg bg-primary/10 text-primary text-xs font-semibold flex items-center group-hover:bg-primary group-hover:text-white transition-colors">
              Book
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CalendarPreview() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const dates = Array.from({ length: 28 }, (_, i) => i + 1);
  const available = [3, 5, 8, 10, 12, 15, 17, 19, 22, 24, 26];

  return (
    <div className="bg-white rounded-3xl shadow-premium-lg border border-border-light p-6 card-hover">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-bold text-heading">August 2026</h4>
        <div className="flex gap-2">
          <div className="w-8 h-8 rounded-lg bg-surface-alt flex items-center justify-center text-body-light">
            ←
          </div>
          <div className="w-8 h-8 rounded-lg bg-surface-alt flex items-center justify-center text-body-light">
            →
          </div>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {days.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium text-body-light py-2"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {dates.map((date) => {
          const isAvailable = available.includes(date);
          const isSelected = date === 12;
          return (
            <div
              key={date}
              className={`text-center text-sm py-2 rounded-lg transition-colors cursor-pointer ${
                isSelected
                  ? "bg-primary text-white font-bold shadow-md"
                  : isAvailable
                  ? "bg-primary/5 text-primary hover:bg-primary/10 font-medium"
                  : "text-body-light/50"
              }`}
            >
              {date}
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex gap-3">
        {["10:00 AM", "2:00 PM", "5:30 PM"].map((t, i) => (
          <div
            key={t}
            className={`flex-1 text-center py-2.5 rounded-xl text-sm font-medium transition-colors ${
              i === 1
                ? "bg-primary text-white shadow-md"
                : "bg-surface-alt text-body-light border border-border-light hover:border-primary/30"
            }`}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProgressPreview() {
  const skills = [
    { name: "React", progress: 85, color: "bg-primary" },
    { name: "TypeScript", progress: 70, color: "bg-indigo" },
    { name: "System Design", progress: 55, color: "bg-teal" },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-premium-lg border border-border-light p-6 card-hover">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-bold text-heading">Your Progress</h4>
        <span className="text-xs font-medium text-success bg-success/10 px-3 py-1 rounded-full">
          +15% this month
        </span>
      </div>
      <div className="space-y-5">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-heading">
                {skill.name}
              </span>
              <span className="text-sm font-semibold text-body-light">
                {skill.progress}%
              </span>
            </div>
            <div className="h-3 bg-surface-alt rounded-full overflow-hidden">
              <div
                className={`h-full ${skill.color} rounded-full transition-all duration-1000`}
                style={{ width: `${skill.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="bg-surface-alt rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-heading">12</div>
          <div className="text-[10px] text-body-light">Sessions</div>
        </div>
        <div className="bg-surface-alt rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-heading">8h</div>
          <div className="text-[10px] text-body-light">Learning</div>
        </div>
        <div className="bg-surface-alt rounded-xl p-3 text-center">
          <div className="text-lg font-bold text-heading">3</div>
          <div className="text-[10px] text-body-light">Mentors</div>
        </div>
      </div>
    </div>
  );
}
