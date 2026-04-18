import { motion } from "framer-motion";
import { Check, Shield, Star, Rocket, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { toast } from "sonner";

const PLANS = [
  {
    name: "Basic",
    price: "Free",
    description: "Start your journey",
    icon: Shield,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/56211762-2f07-4f05-bf82-ad72d2b9bd9d/subscription-basic-badge-5a63aef2-1775558351751.webp",
    features: ["10 Likes per day", "Basic Matching", "Standard Messaging"],
    color: "bg-neutral-100 text-neutral-600",
    buttonText: "Current Plan",
    featured: false,
  },
  {
    name: "Premium",
    price: "$19.99",
    description: "Most popular choice",
    icon: Star,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/56211762-2f07-4f05-bf82-ad72d2b9bd9d/subscription-premium-badge-6682091a-1775558352586.webp",
    features: ["Unlimited Likes", "Advanced Matching", "See who liked you", "Read receipts", "No Ads"],
    color: "bg-rose-100 text-rose-600",
    buttonText: "Upgrade Now",
    featured: true,
  },
  {
    name: "Elite",
    price: "$34.99",
    description: "Maximum visibility",
    icon: Rocket,
    features: ["Priority Matches", "Weekly Profile Boost", "Direct Message without matching", "VIP Support", "Exclusive Badges"],
    color: "bg-amber-100 text-amber-600",
    buttonText: "Go Elite",
    featured: false,
  },
];

export default function Subscription() {
  const handleUpgrade = (planName: string) => {
    toast.info(`Redirecting to payment for ${planName}...`, {
      description: "Payment integration handled by Supabase Edge Functions.",
    });
  };

  return (
    <div className="py-10">
      <div className="mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-600 mb-4"
        >
          <Sparkles className="h-4 w-4" />
          Subscription Plans
        </motion.div>
        <h2 className="mb-4 text-4xl font-bold md:text-5xl">Elevate your dating experience</h2>
        <p className="mx-auto max-w-2xl text-lg text-neutral-500">
          Choose a plan that works best for you. Upgrade anytime to unlock premium features and find your soulmate faster.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {PLANS.map((plan, idx) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`relative flex flex-col rounded-3xl border bg-white p-8 shadow-sm transition-shadow hover:shadow-xl ${
              plan.featured ? "border-rose-500 ring-4 ring-rose-50" : ""
            }`}
          >
            {plan.featured && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-rose-500 px-4 py-1 text-xs font-bold text-white uppercase tracking-wider">
                Recommended
              </div>
            )}

            <div className="mb-6 flex items-center justify-between">
              <div className={`rounded-2xl p-3 ${plan.color}`}>
                <plan.icon className="h-8 w-8" />
              </div>
              {plan.image && (
                <img src={plan.image} alt={plan.name} className="h-12 w-12 object-contain" />
              )}
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-neutral-900">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                {plan.price !== "Free" && <span className="text-neutral-500">/mo</span>}
              </div>
              <p className="mt-2 text-sm text-neutral-500">{plan.description}</p>
            </div>

            <div className="mb-8 flex-1 space-y-4">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-sm text-neutral-600">
                  <div className="rounded-full bg-green-100 p-0.5 text-green-600">
                    <Check className="h-4 w-4" />
                  </div>
                  {feature}
                </div>
              ))}
            </div>

            <Button
              onClick={() => handleUpgrade(plan.name)}
              variant={plan.featured ? "default" : "outline"}
              className={`w-full py-6 text-lg font-bold ${
                plan.featured ? "bg-rose-500 hover:bg-rose-600" : ""
              }`}
            >
              {plan.buttonText}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}