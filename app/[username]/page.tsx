import BookingWidget from "@/components/BookingWidget";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Share2, MoreHorizontal, Star, MapPin, Briefcase, Clock, Award } from "lucide-react";

// Mock data fetching
async function getMentorProfile(username: string) {
  return {
    name: username.charAt(0).toUpperCase() + username.slice(1).replace(/-/g, " "),
    title: "Senior Software Engineer @ Google",
    bio: "I help developers level up their skills through personalized mentorship. With 10+ years in the industry, I specialize in React, system design, and career growth strategies. Let's build your future together.",
    location: "San Francisco, CA",
    experience: "10+ years",
    responseTime: "< 2 hours",
    supporters: 234,
    sessions: 890,
    rating: 4.9,
    reviews: 234,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
    coverImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2070&auto=format&fit=crop",
    skills: ["React", "TypeScript", "Node.js", "System Design", "Career Growth", "GraphQL"],
    reviewsList: [
      {
        name: "Emily W.",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emilyW",
        rating: 5,
        date: "2 weeks ago",
        text: "Incredibly helpful session! Helped me understand advanced React patterns and gave me actionable advice for my job interview.",
      },
      {
        name: "Marcus J.",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcusJ",
        rating: 5,
        date: "1 month ago",
        text: "One of the best mentors I've worked with. Clear communication, deep knowledge, and genuinely cares about your growth.",
      },
      {
        name: "Aisha P.",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aishaP",
        rating: 4,
        date: "1 month ago",
        text: "Great insights on system design. Would definitely book another session for interview prep.",
      },
    ],
  };
}

export default async function MentorPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const resolvedParams = await params;
  const profile = await getMentorProfile(resolvedParams.username);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      {/* Cover Image */}
      <div className="h-72 md:h-80 w-full relative">
        <img
          src={profile.coverImage}
          alt="Cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Profile Header Card */}
            <div className="bg-white rounded-3xl p-8 shadow-premium border border-border-light mb-6">
              <div className="flex justify-between items-start">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-28 h-28 md:w-32 md:h-32 rounded-3xl border-4 border-white bg-surface-alt -mt-24 shadow-premium-lg"
                />
                <div className="flex gap-2">
                  <button className="p-2.5 rounded-xl bg-surface-alt hover:bg-primary/5 text-body-light hover:text-primary transition-colors">
                    <Share2 size={18} />
                  </button>
                  <button className="p-2.5 rounded-xl bg-surface-alt hover:bg-primary/5 text-body-light hover:text-primary transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              </div>

              <h1 className="text-2xl md:text-3xl font-black text-heading mt-5">
                {profile.name}
              </h1>
              <p className="text-primary font-medium mt-1">{profile.title}</p>
              <p className="text-body mt-3 leading-relaxed">{profile.bio}</p>

              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 mt-5">
                <div className="flex items-center gap-1.5 text-sm text-body-light">
                  <MapPin className="w-4 h-4" />
                  {profile.location}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-body-light">
                  <Briefcase className="w-4 h-4" />
                  {profile.experience}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-body-light">
                  <Clock className="w-4 h-4" />
                  Responds {profile.responseTime}
                </div>
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-4 gap-4 pt-6 border-t border-border-light">
                <div className="text-center">
                  <div className="text-xl font-black text-heading">{profile.sessions}</div>
                  <div className="text-xs text-body-light mt-0.5">Sessions</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-black text-heading flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 fill-star text-star" />
                    {profile.rating}
                  </div>
                  <div className="text-xs text-body-light mt-0.5">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-black text-heading">{profile.reviews}</div>
                  <div className="text-xs text-body-light mt-0.5">Reviews</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-black text-heading">{profile.supporters}</div>
                  <div className="text-xs text-body-light mt-0.5">Mentees</div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-3xl p-8 shadow-premium border border-border-light mb-6">
              <div className="flex items-center gap-2 mb-5">
                <Award className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-bold text-heading">Skills & Expertise</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm font-medium text-primary bg-primary/5 px-4 py-2 rounded-xl border border-primary/10 hover:bg-primary/10 transition-colors cursor-pointer"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-3xl p-8 shadow-premium border border-border-light">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-star text-star" />
                  <h3 className="text-xl font-bold text-heading">
                    Reviews ({profile.reviews})
                  </h3>
                </div>
                <div className="flex items-center gap-1 text-sm text-body-light">
                  <Star className="w-4 h-4 fill-star text-star" />
                  <span className="font-semibold text-heading">{profile.rating}</span>
                  <span>average</span>
                </div>
              </div>

              <div className="space-y-6">
                {profile.reviewsList.map((review) => (
                  <div
                    key={review.name}
                    className="pb-6 border-b border-border-light last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-10 h-10 rounded-xl bg-surface-alt"
                      />
                      <div>
                        <p className="font-semibold text-heading text-sm">
                          {review.name}
                        </p>
                        <p className="text-xs text-body-light">{review.date}</p>
                      </div>
                      <div className="ml-auto flex gap-0.5">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-star text-star"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-body text-sm leading-relaxed">
                      {review.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar / Booking Widget */}
          <div className="w-full lg:w-[400px]">
            <BookingWidget mentorName={profile.name} />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}