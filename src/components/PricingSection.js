"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ChefHat, 
  Flame, 
  Utensils, 
  BookOpen, 
  Clock, 
  Heart, 
  Globe, 
  User, 
  Sparkles, 
  Infinity as InfinityIcon 
} from "lucide-react";

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Home Cook",
      description: "Perfect for beginners and small home kitchens.",
      price: isYearly ? "7" : "9",
      billing: "/mo",
      buttonText: "Start 14-day cooking trial",
      subText: isYearly ? "Billed yearly ($84/yr)" : "Free for 14 days · Cancel anytime",
      isPopular: false,
      features: [
        { text: "50 active recipes/mo", icon: BookOpen },
        { text: "3 active timers", icon: Clock },
        { text: "Forever pantry logs", icon: InfinityIcon },
        { text: "Personal taste profile", icon: User },
        { text: "Smart flame tracking", icon: Flame },
        { text: "Meal plating ideas", icon: Sparkles },
        { text: "Public menu page", icon: Globe },
        { text: "Healthy eating checker", icon: Heart },
      ]
    },
    {
      name: "Sous Chef",
      description: "For growing food lovers who need more tools.",
      price: isYearly ? "15" : "19",
      billing: "/mo",
      buttonText: "Start 14-day cooking trial",
      subText: isYearly ? "Billed yearly ($180/yr)" : "Free for 14 days · Cancel anytime",
      isPopular: true,
      features: [
        { text: "500 active recipes/mo", icon: BookOpen },
        { text: "10 active timers", icon: Clock },
        { text: "Forever pantry logs", icon: InfinityIcon },
        { text: "Family taste profiles", icon: User },
        { text: "Smart flame tracking", icon: Flame },
        { text: "Meal plating ideas", icon: Sparkles },
        { text: "Public menu page", icon: Globe },
        { text: "AI recipe generator", icon: ChefHat },
      ]
    },
    {
      name: "Master Chef",
      description: "Unlimited recipes with full culinary control.",
      price: isYearly ? "39" : "49",
      billing: "/mo",
      buttonText: "Start 14-day cooking trial",
      subText: isYearly ? "Billed yearly ($468/yr)" : "Free for 14 days · Cancel anytime",
      isPopular: false,
      features: [
        { text: "Unlimited recipes/mo", icon: BookOpen },
        { text: "Unlimited timers", icon: Clock },
        { text: "Forever pantry logs", icon: InfinityIcon },
        { text: "Guest taste profiles", icon: User },
        { text: "Smart flame tracking", icon: Flame },
        { text: "Meal plating ideas", icon: Sparkles },
        { text: "Public menu page", icon: Globe },
        { text: "Chef utensils guide", icon: Utensils },
      ]
    }
  ];

  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-zinc-100 relative z-20 font-geist">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        
        {/* Eyebrow Badge */}
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block text-[11px] font-medium text-[#ff5500] bg-orange-50 px-3 py-1 rounded-full uppercase tracking-[0.08em] mb-4 select-none"
        >
          Pricing
        </motion.span>

        {/* Section Headers */}
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-4xl sm:text-5xl font-medium tracking-tight text-zinc-950 mb-3 leading-none select-none"
        >
          Premium Cooking, Budget Price
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-base sm:text-lg text-zinc-500 max-w-[600px] mb-8 select-none"
        >
          Get high-end chef capabilities without paying restaurant-level costs.
        </motion.p>

        {/* Billing Toggle Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex items-center justify-center gap-3 mb-12 select-none"
        >
          <div className="bg-zinc-100/80 border border-zinc-200/50 p-1 rounded-full flex items-center relative">
            <button
              onClick={() => setIsYearly(false)}
              className={`relative px-4 py-1.5 text-xs font-medium rounded-full cursor-pointer transition-colors z-10 ${
                !isYearly ? "text-zinc-950 font-semibold" : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              Monthly
              {!isYearly && (
                <motion.div
                  layoutId="active-billing"
                  className="absolute inset-0 bg-white shadow-sm border border-zinc-200/30 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`relative px-4 py-1.5 text-xs font-medium rounded-full cursor-pointer transition-colors z-10 ${
                isYearly ? "text-zinc-950 font-semibold" : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              Yearly
              {isYearly && (
                <motion.div
                  layoutId="active-billing"
                  className="absolute inset-0 bg-white shadow-sm border border-zinc-200/30 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          </div>
          <span className="text-[10px] font-medium text-[#ff5500] bg-orange-50/80 px-2.5 py-0.8 rounded-full border border-orange-100 flex items-center gap-0.5">
            Save 20%
          </span>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-6">
          {plans.map((plan, index) => {
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{
                  background: plan.isPopular 
                    ? "radial-gradient(circle at 50% 0%, rgba(255, 85, 0, 0.12) 0%, rgba(255, 85, 0, 0.02) 60%, #ffffff 100%)" 
                    : index === 0 
                    ? "radial-gradient(circle at 50% 0%, rgba(255, 149, 0, 0.12) 0%, rgba(255, 149, 0, 0.02) 60%, #ffffff 100%)" 
                    : "radial-gradient(circle at 50% 0%, rgba(255, 184, 0, 0.12) 0%, rgba(255, 184, 0, 0.02) 60%, #ffffff 100%)"
                }}
                className={`rounded-[32px] p-4 flex flex-col justify-between h-full transition-all duration-300 relative select-none ${
                  plan.isPopular 
                    ? "border-2 border-[#ff5500] shadow-[0_20px_50px_rgba(255,85,0,0.06)] scale-[1.02] md:scale-[1.03] z-10" 
                    : "border border-zinc-200/60 shadow-sm hover:shadow-md"
                }`}
              >
                {/* Top Section */}
                <div className={`rounded-[24px] p-6 bg-white/85 backdrop-blur-[2px] border flex flex-col justify-between h-full relative ${
                  plan.isPopular ? "border-orange-100" : "border-zinc-100"
                }`}>
                  {/* Popular Badge */}
                  {plan.isPopular && (
                    <span className="absolute top-6 right-6 text-[10px] font-medium text-white bg-[#ff5500] px-3 py-1 rounded-full uppercase tracking-wider">
                      Most popular
                    </span>
                  )}
                  <div>
                    <h3 className="text-2xl font-medium text-zinc-950 mb-1 leading-none">
                      {plan.name}
                    </h3>
                    <p className="text-[13px] text-zinc-400 font-medium leading-relaxed mb-6 mt-2 min-h-[36px]">
                      {plan.description}
                    </p>
                    <div className="flex items-baseline text-zinc-950 mb-6">
                      <span className="text-5xl font-medium tracking-tight">${plan.price}</span>
                      <span className="text-zinc-400 text-[14px] font-medium ml-1">{plan.billing}</span>
                    </div>
                  </div>

                  <div>
                    <motion.button
                      whileHover={{ y: -1.5, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#ff5500] hover:bg-[#e04b00] text-white text-[13.5px] font-medium py-3 px-4 rounded-xl transition-all shadow-sm hover:shadow-[0_4px_12px_rgba(255,85,0,0.25)] cursor-pointer"
                    >
                      {plan.buttonText}
                    </motion.button>
                    <span className="text-center text-[10.5px] text-zinc-400 mt-3.5 block font-medium">
                      {plan.subText}
                    </span>
                  </div>
                </div>

                {/* Bottom Section (Features List) */}
                <div className={`rounded-[24px] p-5 mt-4 border ${
                  plan.isPopular 
                    ? "bg-orange-50/10 border-orange-100" 
                    : "bg-zinc-50/50 border-zinc-100"
                }`}>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-3.5">
                    {plan.features.map((feat, idx) => {
                      const Icon = feat.icon;
                      return (
                        <div key={idx} className="flex items-center gap-2 min-w-0">
                          <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${
                            plan.isPopular ? "text-[#ff5500]" : "text-zinc-400"
                          }`} />
                          <span className={`text-[11.5px] font-medium truncate ${
                            plan.isPopular ? "text-zinc-700" : "text-zinc-500"
                          }`}>
                            {feat.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Footer Custom Plan Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border border-zinc-200/60 rounded-[24px] p-6 bg-white w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 select-none"
        >
          <div>
            <h4 className="text-[14.5px] font-medium text-zinc-950">
              Need a custom cooking plan?
            </h4>
            <p className="text-[12.5px] text-zinc-400 font-medium mt-0.5">
              Custom recipe limits · Masterclass access · Personal chef support. Let's talk.
            </p>
          </div>
          <motion.button
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="border border-zinc-200 hover:border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900 font-medium text-[12.5px] py-2.5 px-5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer flex-shrink-0"
          >
            Contact us <span className="text-[14px]">→</span>
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
