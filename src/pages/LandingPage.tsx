import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { ArrowRight, Shield, Heart, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center gap-10 pt-10 text-center md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-6"
        >
          <h1 className="text-5xl font-extrabold tracking-tight text-neutral-900 md:text-7xl">
            Find your <span className="text-rose-500 text-glow-rose">perfect connection</span> today.
          </h1>
          <p className="text-xl text-neutral-600">
            The modern dating app for meaningful relationships. Verified profiles, 
            English language community, and safe dating environment.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/auth">
              <Button size="lg" className="w-full bg-rose-500 px-8 py-6 text-lg font-semibold hover:bg-rose-600 sm:w-auto">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg font-semibold">
              Learn More
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative w-full overflow-hidden rounded-3xl border shadow-2xl"
        >
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/56211762-2f07-4f05-bf82-ad72d2b9bd9d/hero-couple-dating-80d0c473-1775558352817.webp"
            alt="Happy couple dating"
            className="h-[500px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="grid gap-8 md:grid-cols-3">
        {[
          {
            title: "Verified Community",
            description: "Every member is verified for age (18+) and identity to ensure a safe experience.",
            icon: Shield,
            color: "bg-blue-100 text-blue-600",
          },
          {
            title: "Meaningful Matches",
            description: "Our algorithm focuses on compatibility and shared interests, not just photos.",
            icon: Heart,
            color: "bg-rose-100 text-rose-600",
          },
          {
            title: "Instant Chat",
            description: "Start conversations instantly with your matches and build real connections.",
            icon: Zap,
            color: "bg-amber-100 text-amber-600",
          },
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col items-center gap-4 rounded-2xl border bg-white p-8 text-center shadow-sm"
          >
            <div className={`rounded-full p-4 ${feature.color}`}>
              <feature.icon className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold">{feature.title}</h3>
            <p className="text-neutral-500">{feature.description}</p>
          </motion.div>
        ))}
      </section>

      {/* Trust Quote */}
      <section className="rounded-3xl bg-rose-500 py-16 px-8 text-center text-white">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">English Language Exclusive</h2>
        <p className="mx-auto max-w-2xl text-lg opacity-90">
          SoulLink is designed for the English-speaking community worldwide. 
          Communicate clearly and find people who speak your language.
        </p>
      </section>
    </div>
  );
}