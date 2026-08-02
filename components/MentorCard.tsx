import { Star } from "lucide-react";

export interface MentorData {
  name: string;
  title: string;
  avatar: string;
  skills: string[];
  rating: number;
  reviews: number;
  price: number;
  sessions: number;
}

export default function MentorCard({ mentor }: { mentor: MentorData }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-premium card-hover border border-border-light group">
      {/* Avatar & Info */}
      <div className="flex items-start gap-4 mb-4">
        <div className="relative">
          <img
            src={mentor.avatar}
            alt={mentor.name}
            className="w-16 h-16 rounded-2xl bg-surface-alt object-cover"
          />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-success border-2 border-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-heading truncate group-hover:text-primary transition-colors">
            {mentor.name}
          </h3>
          <p className="text-sm text-body-light truncate">{mentor.title}</p>
          <div className="flex items-center gap-1 mt-1">
            <Star className="w-4 h-4 fill-star text-star" />
            <span className="text-sm font-semibold text-heading">
              {mentor.rating}
            </span>
            <span className="text-xs text-body-light">
              ({mentor.reviews} reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {mentor.skills.map((skill) => (
          <span
            key={skill}
            className="text-xs font-medium text-primary bg-primary/5 px-3 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Bottom */}
      <div className="flex items-center justify-between pt-4 border-t border-border-light">
        <div>
          <span className="text-2xl font-black text-heading">${mentor.price}</span>
          <span className="text-sm text-body-light ml-1">/session</span>
        </div>
        <button className="btn-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:shadow-primary/30 transition-all">
          <span>Book Now</span>
        </button>
      </div>
    </div>
  );
}
