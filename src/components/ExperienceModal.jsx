import { useState, useMemo } from "react";
import LoginModal from "./LoginModal";

function generateWeekSlots(weekOffset = 0) {
  const today = new Date(2026, 2, 17);
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() + weekOffset * 7);
  const TIMES = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "5:00 PM"];
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    const isPast = d < today;
    const slots = isPast ? [] : TIMES.filter((_, j) => (i + j) % 3 !== 0).slice(0, 3);
    return { date: d, dayName: DAYS[d.getDay()], dayNum: d.getDate(), month: MONTHS[d.getMonth()], isPast, slots };
  });
}

const StarIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const DEFAULT_REVIEWS = [
  { name: "Sarah M.", location: "New York, USA", date: "February 2026", avatar: "https://i.pravatar.cc/150?img=5", comment: "An absolutely incredible experience. Kenda's passion for Clyfford Still's work is infectious. We got to see parts of the museum most visitors never access. Highly recommend to anyone who loves art or wants to understand abstract expressionism." },
  { name: "James L.", location: "London, UK", date: "January 2026", avatar: "https://i.pravatar.cc/150?img=12", comment: "Kenda is a wonderful host and educator. The behind-the-scenes access was truly special. I left with a completely new appreciation for Still's work and modern art in general." },
  { name: "Amara K.", location: "Toronto, Canada", date: "December 2025", avatar: "https://i.pravatar.cc/150?img=25", comment: "One of the best experiences I've had on Airbnb. The museum is stunning and Kenda made it come alive. The small group size made it feel very personal." },
  { name: "David R.", location: "Chicago, IL", date: "November 2025", avatar: "https://i.pravatar.cc/150?img=33", comment: "Absolutely worth every penny. Kenda's knowledge of the collection is unmatched and the exclusive access made this feel like a truly VIP experience." },
];

const DEFAULT_WHAT_YOULL_DO = [
  { title: "Discover Clyfford Still", desc: "Dive into the abstract work of the most famous painter you've never heard of.", image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=400&q=80" },
  { title: "Explore the show", desc: "Experience Still's range of work and the massive, vibrant paintings on view in the current exhibition.", image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&q=80" },
  { title: "Exclusive access to the collection", desc: "Dive into the behind-the-scenes spaces with arts professionals at the Clyfford Still Museum.", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80" },
];

const SPECIALTIES = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80",
  "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
];

const ReviewsRow = ({ reviews, reviewCount, rating }) => (
  <div className="border-t border-gray-100 mt-6 pt-6">
    <div className="flex items-center gap-2 mb-4">
      <StarIcon className="w-5 h-5 text-gray-900" />
      <span className="text-xl font-semibold text-gray-900">
        {reviewCount > 0 ? `${rating} · ${reviewCount} reviews` : "No reviews yet"}
      </span>
    </div>
    <div className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
      {reviews.map((r, i) => (
        <div key={i} className="flex-shrink-0 w-72 border border-gray-200 rounded-2xl p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center gap-0.5 mb-1">
              {[...Array(5)].map((_, j) => <StarIcon key={j} className="w-3 h-3 text-gray-900" />)}
              <span className="text-xs text-gray-400 ml-1">· {r.date}</span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed line-clamp-4">{r.comment || r.text}</p>
            <button className="text-sm font-semibold underline text-gray-900 mt-1">Show more</button>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <img src={r.avatar || `https://i.pravatar.cc/40?u=${r.name}${i}`} alt={r.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">{r.name}</p>
              <p className="text-xs text-gray-500">{r.location}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
    <button className="mt-5 w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3.5 rounded-2xl transition-colors text-sm">Show all reviews</button>
    <p className="text-xs text-gray-400 underline text-center mt-3">Learn how reviews work</p>
  </div>
);
