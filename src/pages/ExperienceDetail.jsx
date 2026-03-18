import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LoginModal from "../components/LoginModal";
import { experiences } from "../data/experiences";
import PeopleIcon from '@mui/icons-material/People';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import AccessibleIcon from '@mui/icons-material/Accessible';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

// ── helpers ──────────────────────────────────────────────────────────────────

const StarIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const DEFAULT_STEPS = [
  { title: "Meet your host", desc: "Gather at the meeting point and get introduced to the experience.", image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=400&q=80" },
  { title: "Dive into the activity", desc: "Enjoy the main highlight of the experience with expert guidance.", image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&q=80" },
  { title: "Exclusive access", desc: "Go behind the scenes and explore areas most visitors never see.", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80" },
];

const DEFAULT_REVIEWS = [
  { name: "Sarah M.", location: "New York, USA", date: "February 2026", avatar: "https://i.pravatar.cc/150?img=5", comment: "An absolutely incredible experience. The passion is infectious and we got to see parts most visitors never access." },
  { name: "James L.", location: "London, UK", date: "January 2026", avatar: "https://i.pravatar.cc/150?img=12", comment: "Wonderful host and educator. The behind-the-scenes access was truly special." },
  { name: "Amara K.", location: "Toronto, Canada", date: "December 2025", avatar: "https://i.pravatar.cc/150?img=25", comment: "One of the best experiences I've had on Airbnb. Small group size made it very personal." },
  { name: "David R.", location: "Chicago, IL", date: "November 2025", avatar: "https://i.pravatar.cc/150?img=33", comment: "Absolutely worth every penny. The exclusive access made this feel like a truly VIP experience." },
];

// ── right sidebar ─────────────────────────────────────────────────────────────
const BookingCard = ({ experience }) => {
  const hostName = (experience.host ?? "Your Host").replace("Hosted by ", "");
  const hostAvatar = experience.hostAvatar ?? `https://i.pravatar.cc/150?u=${hostName}`;
  const upcomingSlot = { label: "Wednesday, May 13", time: "1:00 – 5:30 PM" };

  return (
    <div className="space-y-4">

      {/* ── Title card ── */}
      <div className="bg-white rounded-2xl p-5">
        <h2 className="text-lg font-bold text-gray-900 leading-snug mb-1">{experience.title}</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          {experience.shortDesc ?? `Join your host for an unforgettable ${experience.category?.toLowerCase()} experience in ${experience.location}.`}
        </p>
        <p className="text-xs text-gray-400">{experience.location} · {experience.category}</p>
      </div>

      {/* ── Listing highlights ── */}
      <div className="bg-white rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Listing highlights</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={hostAvatar} alt={hostName} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">Hosted by {hostName}</p>
              <p className="text-xs text-gray-500">{experience.category} host</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-xl leading-none mt-0.5">🪶</span>
            <div>
              <p className="text-sm font-semibold text-gray-900">Airbnb Original</p>
              <p className="text-xs text-gray-500">This experience was designed by {hostName} exclusively for Airbnb.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-gray-900">{experience.location}</p>
              <p className="text-xs text-gray-500">{experience.category}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-gray-900">Official experience</p>
              <p className="text-xs text-gray-500">Created to bring you closer to the action.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Booking card ── */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
          <span className="text-sm font-semibold text-gray-900">Coming Apr 29</span>
          <button className="bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
            Notify me
          </button>
        </div>
        <div className="border border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">{upcomingSlot.label}</p>
            <p className="text-xs text-gray-500 mt-0.5">{upcomingSlot.time}</p>
          </div>
          <span className="text-xs text-gray-400 font-medium">Coming soon</span>
        </div>
      </div>

    </div>
  );
};

// ── main page ─────────────────────────────────────────────────────────────────
const ExperienceDetail = () => {
  const { experienceId } = useParams();
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [booking, setBooking] = useState(null);
  const [showNotify, setShowNotify] = useState(false);
  const [activeStep, setActiveStep] = useState(null); // index of open step

  const experience = experiences.find((e) => String(e.id) === String(experienceId)) ?? experiences[0];

  const images = experience.images?.length ? experience.images : [experience.image];
  const steps = experience.whatYoullDo ?? DEFAULT_STEPS;
  const reviews = experience.reviewsList ?? DEFAULT_REVIEWS;
  const hostName = (experience.host ?? "Your Host").replace("Hosted by ", "");
  const hostAvatar = experience.hostAvatar ?? `https://i.pravatar.cc/150?u=${hostName}`;
  const included = experience.included ?? ["Professional guide", "All materials", "Refreshments"];
  const languages = experience.languages ?? ["English"];

  const handleReserve = (details) => {
    setBooking(details);
    setShowLogin(true);
  };

  return (
    <div className="min-h-screen bg-white rounded-b-lg">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">

        {/* Back */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 mb-5 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Experiences
        </button>

        {/* Photo grid + booking card */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT — photos + content */}
          <div className="flex-1 min-w-0">

            {/* Photo grid */}
            <div className="grid grid-cols-2 gap-2 rounded-2xl overflow-hidden mb-8">
              {/* Main large image */}
              <div className="col-span-2 sm:col-span-1 row-span-2 relative aspect-[4/3] sm:aspect-auto">
                <img src={images[0]} alt={experience.title} className="w-full h-full object-cover" />
              </div>
              {/* Side images */}
              {images.slice(1, 3).map((img, i) => (
                <div key={i} className="relative aspect-[4/3] hidden sm:block">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
              {/* Show all photos button */}
              <button
                onClick={() => setActiveImg(0)}
                className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-xs font-semibold text-gray-800 px-3 py-1.5 rounded-full shadow transition-colors hidden sm:flex items-center gap-1.5"
                style={{ position: "relative", gridColumn: "1 / -1", justifySelf: "end", marginTop: "-2.5rem", marginRight: "0.5rem", zIndex: 10 }}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
                Show all photos
              </button>
            </div>

            {/* What you'll do */}
            <div className="border-b border-gray-100 pb-8 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">What you'll do</h2>
              <p className="text-gray-700 text-sm leading-relaxed mb-6">{experience.description}</p>
              <div className="space-y-5">
                {steps.map((step, i) => (
                  <div
                    key={i}
                    className="flex gap-4 items-start cursor-pointer group"
                    onClick={() => setActiveStep(i)}
                  >
                    <img src={step.image} alt={step.title} className="w-20 h-16 rounded-xl object-cover flex-shrink-0 group-hover:opacity-90 transition-opacity" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900 group-hover:underline">{step.title}</p>
                      <p className="text-sm text-gray-600 mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              {languages.length > 0 && (
                <p className="text-sm text-gray-500 mt-5">This experience is hosted in {languages.join(", ")}.</p>
              )}
            </div>

            {/* Where we'll meet */}
            <div className="border-b border-gray-100 pb-8 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Where we'll meet</h2>
              <p className="text-sm text-gray-600 mb-4">{experience.location}</p>
              {/* Static map placeholder */}
              <div className="w-full h-56 rounded-2xl overflow-hidden bg-gray-100 relative">
                <iframe
                  title="map"
                  className="w-full h-full border-0"
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(experience.location)}&output=embed&z=13`}
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                  Meeting point
                </div>
              </div>
            </div>

            {/* About the host */}
            <div className="border-b border-gray-100 pb-8 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-5">About me</h2>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex flex-col items-center text-center bg-gray-50 rounded-2xl p-6 sm:w-48 flex-shrink-0">
                  <img src={hostAvatar} alt={hostName} className="w-20 h-20 rounded-full object-cover mb-3" />
                  <p className="font-bold text-gray-900 text-lg">{hostName}</p>
                  <p className="text-xs text-gray-500 mt-1">{experience.category} host</p>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    {experience.hostBio ?? `Hi, I'm ${hostName}! I'm passionate about sharing this experience with visitors from around the world. With years of expertise in ${experience.category?.toLowerCase()}, I'll make sure you have an unforgettable time.`}
                  </p>
                  <button className="w-full sm:w-auto border border-gray-900 text-gray-900 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors">
                    Message {hostName}
                  </button>
                  <p className="text-xs text-gray-400 mt-2">To help protect your payment, always use Airbnb to send money and communicate with hosts.</p>
                </div>
              </div>
            </div>

            {/* Things to know */}
            <div className="border-b border-gray-100 pb-8 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Things to know
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { icon: PeopleIcon, title: "Guest requirements", desc: "Guests ages 8 and up can attend." },
                  { icon: DirectionsWalkIcon , title: "Activity level", desc: "The activity level is light and the skill level is beginner." },
                  { icon: BusinessCenterIcon, title: "What to bring", desc: "Proper identification (a valid government-issued ID) will be required upon check-in." },
                  { icon: AccessibleIcon, title: "Accessibility", desc: "Message your host for details." },
                  { icon: EventBusyIcon, title: "Cancellation policy", desc: "Cancel at least 3 days before the start time for a full refund." },
                  { icon: VerifiedUserIcon, title: "Pre-screening", desc: "2 guest maximum per booking. Guests must pass an Airbnb pre-screening." },
                ].map((item) => (
                  <div key={item.title} className="flex flex-col gap-1">
                    <span className="mb-1">
                      {typeof item.icon === "string" ? item.icon : <item.icon fontSize="medium" />}
                    </span>

                    <p className="text-sm font-semibold text-gray-900">
                      {item.title}
                    </p>

                    <p className="text-sm text-gray-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Airbnb Originals banner */}
            
          </div>

          {/* RIGHT — sticky booking card */}
          <div className="lg:w-[360px] flex-shrink-0">
            <div className="sticky top-24">
              <BookingCard experience={experience} onReserve={handleReserve} />
              <p className="text-xs text-gray-400 text-center mt-3 underline cursor-pointer">See an issue? Report this listing</p>
            </div>
          </div>

        </div>
      </div>

      {/* Popular with travelers */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-8">Popular with travelers from your area</h2>
        {[
          { city: "Paris", items: [
            { title: "Learn to bake classic French croissants", rating: 4.95, price: 121, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80", guest: true },
            { title: "Speakeasy secrets: discover Paris's hidden bars", rating: 4.9, price: 29, image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80", guest: true },
            { title: "No Diet Club - Best food tour in Le Marais", rating: 4.93, price: 75, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80", guest: true },
            { title: "Haunted Paris Tour - Ghosts, Legends, True Crime", rating: 4.97, price: 29, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80", guest: true },
            { title: "Learn to bake French macarons in a private kitchen", rating: 4.95, price: 109, image: "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=400&q=80", guest: true },
            { title: "French wine, champagne and cheese in a hidden shop", rating: 4.99, price: 91, image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80", guest: true },
            { title: "Discover your colorimetry", rating: 4.95, price: 107, image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80", guest: false },
            { title: "Discover Paris in a stylish Citroën", rating: 4.97, price: 109, image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&q=80", guest: true },
          ]},
          { city: "London", items: [
            { title: "Explore 30+ London sights", rating: 4.91, price: 24, image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80", guest: true },
            { title: "Top-Rated London Harry Potter Tour—Family Friendly", rating: 4.86, price: 18, image: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=400&q=80", guest: true },
            { title: "Walk London with a local in easy English", rating: 4.98, price: 20, image: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=400&q=80", guest: true },
            { title: "Explore the hidden pubs of London", rating: 4.96, price: 39, image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=400&q=80", guest: true },
            { title: "Non-touristy & Unseen London with an Urban Planner", rating: 4.97, price: 56, image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80", guest: true },
            { title: "Changing of the Guard Walking Tour", rating: 4.95, price: 19, image: "https://images.unsplash.com/photo-1520986606214-8b456906c813?w=400&q=80", guest: true },
            { title: "London sightseeing walking tour with 30 sights", rating: 4.95, price: 22, image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=400&q=80", guest: true },
            { title: "No Diet Club - Best food tour in East London", rating: 4.96, price: 83, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80", guest: true },
          ]},
          { city: "Rome", items: [
            { title: "Colosseum, Forum, and Palatine Hill Guided Tour", rating: 4.68, price: 62, image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=80", guest: true },
            { title: "Vatican & St Peter's Basilica: unlock the wonders", rating: 4.97, price: 69, image: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=400&q=80", guest: true },
            { title: "Make handmade fettuccine and tiramisu with a local", rating: 4.87, price: 57, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&q=80", guest: true },
            { title: "Step onto the arena floor at the Colosseum", rating: 4.99, price: 102, image: "https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=400&q=80", guest: true },
            { title: "Complete Vatican Tour: Museums, Sistine & Basilica", rating: 4.89, price: 98, image: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=400&q=80", guest: true },
            { title: "Discover Rome Highlights by Golf Cart", rating: 4.97, price: 52, image: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=400&q=80", guest: true },
            { title: "Make pasta and tiramisù with wine and limoncello", rating: 4.88, price: 65, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80", guest: true },
            { title: "Focaccia, Pesto e Tiramisù in the Roman countryside", rating: 5, price: 92, image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&q=80", guest: true },
          ]},
          { city: "Madrid", items: [
            { title: "Freetour Discover the historic Madrid", rating: 4.85, price: 3, image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&q=80", guest: true },
            { title: "Enjoy Authentic Flamenco", rating: 4.89, price: 36, image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=400&q=80", guest: true },
            { title: "Discover Prado's masterpieces", rating: 4.99, price: 43, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", guest: true },
            { title: "Explore Madrid's best rooftop bars with a US expat", rating: 4.94, price: 27, image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=400&q=80", guest: true },
            { title: "Taste Spanish wines in Madrid", rating: 4.93, price: 23, image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80", guest: true },
            { title: "Tim Bikes highlights bike tour Madrid", rating: 4.92, price: 34, image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80", guest: true },
            { title: "Hidden Madrid: History, Secrets and Stories", rating: 4.91, price: 33, image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&q=80", guest: true },
            { title: "Travel through medieval Spain in Toledo and Segovia", rating: 4.93, price: 149, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", guest: true },
          ]},
          { city: "Barcelona", items: [
            { title: "Watch Barça match with local top fan seats", rating: 4.96, price: 457, image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&q=80", guest: true },
            { title: "Sunset Sail in Barcelona w/ young & local captain", rating: 4.91, price: 57, image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80", guest: true },
            { title: "Sagrada Familia Sunset and Gaudi Tour", rating: 4.92, price: 4, image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&q=80", guest: true },
            { title: "Paella in my secret garden", rating: 4.98, price: 79, image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&q=80", guest: true },
            { title: "Step inside the Sagrada Familia with a guide", rating: 4.79, price: 68, image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&q=80", guest: true },
            { title: "THiS Is PaellA make paella with an expert chef", rating: 4.99, price: 69, image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&q=80", guest: true },
          ]},
        ].map(({ city, items }) => (
          <div key={city} className="mb-10">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Experiences in {city}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {items.map((item, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="relative rounded-2xl overflow-hidden aspect-square mb-2">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    {item.guest && (
                      <span className="absolute top-2 left-2 bg-white text-gray-900 text-[10px] font-semibold px-2 py-0.5 rounded-full shadow">
                        Guest favorite
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{city}</p>
                  <p className="text-xs font-semibold text-gray-900 leading-snug line-clamp-2 mt-0.5">{item.title}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <svg className="w-3 h-3 fill-current text-gray-900" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-xs text-gray-700">{item.rating}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Available now</p>
                  <p className="text-xs font-semibold text-gray-900 mt-0.5">${item.price} <span className="font-normal text-gray-500">/ person</span></p>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm font-semibold text-gray-900 underline">Show all</button>
          </div>
        ))}
      </div>

      {/* Booking confirmation */}
      {booking && showLogin && (
        <>
          <div className="fixed inset-0 bg-black/50 z-[60]" onClick={() => setShowLogin(false)} />
          <div className="fixed inset-0 z-[65] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Confirm booking</h3>
                <button onClick={() => setShowLogin(false)} className="p-1.5 rounded-full hover:bg-gray-100">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex justify-between"><span className="text-gray-500">Experience</span><span className="font-medium text-right max-w-[60%]">{experience.title}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Date</span><span className="font-medium">{booking.selectedDay?.dayName}, {booking.selectedDay?.month} {booking.selectedDay?.dayNum}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Time</span><span className="font-medium">{booking.selectedTime}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Guests</span><span className="font-medium">{booking.guests}</span></div>
                <div className="flex justify-between border-t border-gray-100 pt-3 font-semibold text-gray-900"><span>Total</span><span>${booking.total}</span></div>
              </div>
              <button onClick={() => setShowLogin(false)} className="mt-5 w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3.5 rounded-2xl transition-colors">
                Continue to payment
              </button>
              <p className="text-xs text-gray-400 text-center mt-2">You won't be charged yet</p>
            </div>
          </div>
        </>
      )}  

        <div className="bg-[#f0ede8] h-120 rounded-[80px] rounded-b-none p-8 pt-16 text-center">
          <div className="text-5xl mb-4">🪶</div>
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Airbnb Originals are <br /> designed for Airbnb</h3>
            <p className="text-sm text-gray-600 pb-15">Airbnb Originals are vetted for quality and hosted by the <br /> world’s most interesting people. <button className="underline font-medium cursor-pointer">Learn more</button></p>
            <div className="my-4  ">
              <hr className="my-2 pt-5 border-gray-300" />
              <p className="text-gray-700 text-sm pb-5" >See an issue? <span className="underline cursor-pointer">Report this listing</span> </p>
          </div>
        </div>
       {/* ── Mobile sticky bottom bar ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        {/* White pill card */}
        <div className="bg-white px-4 pb-4 pt-0">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            {/* Coming Apr 29 row */}
            <div className="flex items-center justify-between px-5 py-4">
              <span className="text-base font-semibold text-gray-900">Coming Apr 29</span>
              <button
                onClick={() => setShowNotify(true)}
                className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors"
              >
                Notify me
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* ── Step detail modal ── */}
      {activeStep !== null && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[70]" onClick={() => setActiveStep(null)} />
          <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl flex overflow-hidden max-w-3xl w-full max-h-[90vh] relative">
              {/* Close */}
              <button
                onClick={() => setActiveStep(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white shadow transition-colors"
              >
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Thumbnail sidebar */}
              <div className="hidden sm:flex flex-col gap-2 p-3 bg-gray-50 border-r border-gray-100 overflow-y-auto w-24 flex-shrink-0">
                {steps.map((step, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`w-full aspect-square rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      i === activeStep ? "border-gray-900" : "border-transparent opacity-60 hover:opacity-90"
                    }`}
                  >
                    <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                  </button>
                ))}
                {/* Down arrow if more steps */}
                {steps.length > 4 && (
                  <div className="flex justify-center pt-1">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Main image */}
              <div className="p-5  w-1/2 flex-shrink-0 hidden sm:block">
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-full rounded-xl h-full object-cover"
                />
              </div>

              {/* Mobile: full-width image on top */}
              <div className="sm:hidden w-full h-48 flex-shrink-0 absolute top-0 left-0">
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col justify-center px-8 py-10 sm:py-12 flex-1 sm:mt-0 mt-48">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 text-center">
                  {steps[activeStep].title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed text-center">
                  {steps[activeStep].desc}
                </p>

                {/* Prev / Next */}
                <div className="flex items-center justify-between mt-8">
                  <button
                    onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                    disabled={activeStep === 0}
                    className="p-2.5 rounded-full border border-gray-200 hover:border-gray-400 disabled:opacity-30 transition-colors"
                  >
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <span className="text-xs text-gray-400">{activeStep + 1} / {steps.length}</span>
                  <button
                    onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
                    disabled={activeStep === steps.length - 1}
                    className="p-2.5 rounded-full border border-gray-200 hover:border-gray-400 disabled:opacity-30 transition-colors"
                  >
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── Notify me popup (bottom sheet) ── */}
      {showNotify && (
        <>
          <div className="fixed inset-0 bg-black/40 z-[70]" onClick={() => setShowNotify(false)} />
          <div className="fixed bottom-0 left-0 right-0 z-[75] lg:hidden">
            <div className="bg-white rounded-t-3xl shadow-2xl px-6 pt-6 pb-10">
              {/* Close button */}
              <button
                onClick={() => setShowNotify(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              {/* Airbnb logo */}
              <div className="pt-20 flex justify-center mt-6 mb-6">
                <div className="w-20 h-20 bg-rose-500 rounded-2xl flex items-center justify-center">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8fYsTmR0-TXLa06mx13LRXBgbNyBgylU3cw&s" alt="" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-3">Get the app</h3>
              <p className="text-sm text-gray-500 text-center leading-relaxed mb-8">
                Use the Airbnb app to book experiences and get notified about new openings.
              </p>
              <button
                onClick={() => setShowNotify(false)}
                className="cursor-pointer w-full py-4 rounded-full text-white font-semibold text-base transition-colors"
                style={{ background: "linear-gradient(to right, #e61e4d, #e31c5f, #d70466)" }}
              >
                Download Airbnb
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ExperienceDetail;
