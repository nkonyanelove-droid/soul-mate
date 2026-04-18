import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Info, MapPin, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import { Profile } from "../types";

const MOCK_PROFILES: Profile[] = [
  {
    id: "1",
    name: "Alex",
    age: 25,
    bio: "Passionate about photography and exploring hidden gems in the city. Let's find a great coffee spot!",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/56211762-2f07-4f05-bf82-ad72d2b9bd9d/profile-male-1-a3174c33-1775558353097.webp",
    distance: "2 miles away",
    interests: ["Photography", "Travel", "Coffee"],
  },
  {
    id: "2",
    name: "Sarah",
    age: 22,
    bio: "Art lover, occasional hiker, and professional pizza taster. Looking for someone to share adventures with.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/56211762-2f07-4f05-bf82-ad72d2b9bd9d/profile-female-1-c95c763b-1775558352783.webp",
    distance: "5 miles away",
    interests: ["Art", "Hiking", "Movies"],
  },
];

export default function Discover() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<null | "left" | "right">(null);

  const currentProfile = MOCK_PROFILES[currentIndex];

  const handleAction = (type: "like" | "dislike") => {
    setDirection(type === "like" ? "right" : "left");
    
    setTimeout(() => {
      if (type === "like") {
        toast.success(`You liked ${currentProfile.name}!`);
        if (Math.random() > 0.5) {
          toast("It's a Match! 🎉", {
            description: `You and ${currentProfile.name} have liked each other.`,
            action: {
              label: "Chat Now",
              onClick: () => console.log("Navigate to chat"),
            },
          });
        }
      }
      
      setDirection(null);
      setCurrentIndex((prev) => (prev + 1) % MOCK_PROFILES.length);
    }, 300);
  };

  return (
    <div className="flex flex-col items-center justify-center py-4 md:py-10">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
          Discover <Sparkles className="text-amber-500 fill-amber-500 h-6 w-6" />
        </h2>
        <p className="text-neutral-500">Find people near you with similar interests</p>
      </div>

      <div className="relative h-[600px] w-full max-w-[400px]">
        <AnimatePresence mode="wait">
          {currentProfile && (
            <motion.div
              key={currentProfile.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                x: direction === "right" ? 400 : direction === "left" ? -400 : 0,
                rotate: direction === "right" ? 10 : direction === "left" ? -10 : 0,
              }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="absolute inset-0 z-10"
            >
              <div className="h-full w-full overflow-hidden rounded-3xl border bg-white shadow-2xl">
                <img
                  src={currentProfile.image}
                  alt={currentProfile.name}
                  className="h-2/3 w-full object-cover"
                />
                <div className="p-6 space-y-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">
                        {currentProfile.name}, {currentProfile.age}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-neutral-500">
                        <MapPin className="h-3 w-3" />
                        {currentProfile.distance}
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <Info className="h-5 w-5" />
                    </Button>
                  </div>
                  <p className="line-clamp-2 text-sm text-neutral-600">
                    {currentProfile.bio}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentProfile.interests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-600"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dummy Stack Effect */}
        <div className="absolute inset-0 translate-y-4 scale-[0.97] opacity-50 blur-[1px]">
          <div className="h-full w-full rounded-3xl border bg-neutral-200 shadow-lg" />
        </div>
      </div>

      <div className="mt-8 flex gap-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleAction("dislike")}
          className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-neutral-200 bg-white text-neutral-400 shadow-md transition-colors hover:border-neutral-300 hover:text-neutral-600"
        >
          <X className="h-8 w-8" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleAction("like")}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg shadow-rose-200 transition-colors hover:bg-rose-600"
        >
          <Heart className="h-8 w-8 fill-current" />
        </motion.button>
      </div>
    </div>
  );
}