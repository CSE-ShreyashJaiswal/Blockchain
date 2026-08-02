"use client";

import { useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Emily Watson",
    role: "Frontend Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
    content:
      "SkillBridge completely changed my career trajectory. My mentor helped me land a role at a top startup within 3 months. The 1-on-1 sessions were incredibly focused and actionable.",
    rating: 5,
    result: "Landed dream job in 3 months",
  },
  {
    name: "Marcus Johnson",
    role: "Data Scientist",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus",
    content:
      "I went from knowing basic Python to building ML models in production. My mentor's real-world experience at Google made every session incredibly valuable.",
    rating: 5,
    result: "Promoted to Senior DS",
  },
  {
    name: "Aisha Patel",
    role: "UX Designer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aisha",
    content:
      "The design mentorship I received was world-class. My mentor reviewed my portfolio, taught me design thinking, and connected me with hiring managers.",
    rating: 5,
    result: "Portfolio views up 400%",
  },
  {
    name: "Ryan O'Brien",
    role: "Startup Founder",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ryan",
    content:
      "Having a CTO mentor review my architecture decisions saved me months of rework. SkillBridge mentors aren't just teachers — they're strategic advisors.",
    rating: 5,
    result: "Raised $2M seed round",
  },
  {
    name: "Lucia Fernandez",
    role: "Mobile Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lucia",
    content:
      "My iOS mentor helped me understand advanced SwiftUI patterns. I shipped my first indie app within 6 weeks of starting mentorship!",
    rating: 5,
    result: "Shipped first app in 6 weeks",
  },
];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 400;
      scrollRef.current.scrollBy({
        left: dir === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-surface-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
          <div>
            <span className="inline-block text-sm font-semibold text-teal bg-teal/10 px-4 py-1.5 rounded-full mb-4">
              Success Stories
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-3">
              What Our Mentees Say
            </h2>
            <p className="text-lg text-white/50 max-w-xl">
              Real results from real people. See how SkillBridge mentorship has
              transformed careers.
            </p>
          </div>
          <div className="flex gap-3 mt-6 md:mt-0">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Cards */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-6 px-6"
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="min-w-[340px] md:min-w-[400px] bg-white/5 backdrop-blur-sm rounded-3xl p-7 border border-white/10 shrink-0 hover:bg-white/10 transition-colors group"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-primary/40 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-star text-star" />
                ))}
              </div>

              <p className="text-white/80 leading-relaxed mb-6 text-[15px]">
                &ldquo;{t.content}&rdquo;
              </p>

              {/* Result Badge */}
              <div className="inline-flex items-center gap-2 bg-success/10 text-success text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                {t.result}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full bg-white/10"
                />
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
