"use client";

import { useEffect, useRef, useState } from "react";
import { Users, MessageCircle, Lightbulb, Globe } from "lucide-react";

const stats = [
  { icon: Users, value: 10000, suffix: "+", label: "Expert Mentors", color: "text-primary" },
  { icon: MessageCircle, value: 50000, suffix: "+", label: "Sessions Completed", color: "text-indigo" },
  { icon: Lightbulb, value: 120, suffix: "+", label: "Skills Available", color: "text-teal" },
  { icon: Globe, value: 85, suffix: "+", label: "Countries", color: "text-primary-light" },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section className="relative -mt-16 z-20 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-premium-lg border border-border-light p-8 md:p-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/5 mb-3 group-hover:bg-primary/10 transition-colors">
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-2xl md:text-3xl font-black text-heading">
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-body-light mt-1">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
