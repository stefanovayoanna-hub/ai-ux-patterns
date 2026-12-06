import React from "react";
import { motion } from "framer-motion";
import { Camera, Check, MessageCircle } from "lucide-react";

/* Nouri, the AI coach from Bite & Burn */
export function NouriAvatar({ size = 28, className = "" }) {
  return (
    <span
      className={`inline-block flex-shrink-0 rounded-full overflow-hidden bg-[#FFE6D5] ${className}`}
      style={{ width: size, height: size }}
    >
      <img src="/nouri/avatar.webp" alt="" width={size} height={size} className="w-full h-full object-cover" draggable={false} />
    </span>
  );
}

/* Full-body poses: wave, thinking, thumbs-up, photo */
export function NouriPose({ pose = "wave", height = 160, className = "", alt = "" }) {
  return <img src={`/nouri/${pose}.webp`} alt={alt} style={{ height }} className={`w-auto select-none ${className}`} draggable={false} />;
}

/* Splash: the first screen of the app */
export function NouriSplash({ onAsk, onSkip }) {
  return (
    <div
      className="absolute inset-0 flex justify-center"
      style={{ background: "linear-gradient(180deg, #DA5818 0%, #EE7B39 35%, #FBE3D3 70%, #F9DCC8 100%)" }}
    >
      <div className="relative w-full h-full overflow-hidden">
        <motion.img
          src="/nouri/splash.webp"
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div
          className="absolute inset-x-0 top-0 h-[48%]"
          style={{ background: "linear-gradient(180deg, rgba(138,46,6,0.42) 0%, rgba(138,46,6,0.28) 55%, rgba(138,46,6,0) 100%)" }}
          aria-hidden="true"
        />
        <div className="relative px-6 pt-8 text-white">
          <img src="/nouri/logo-white.png" alt="Bite & Burn" className="h-9 w-auto" />
          <h2 className="font-display text-[38px] leading-[1.04] font-bold mt-4">
            Nouri’s<br />watching your plate. <span className="text-[#FFE0C9]">Kindly.</span>
          </h2>
          <p className="text-[17px] leading-snug mt-2.5 max-w-[280px] font-medium">Snap a meal. He does the maths, you make the calls.</p>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 px-6 pb-7 pt-10 flex flex-col items-center gap-2"
          style={{ background: "linear-gradient(180deg, rgba(249,220,200,0) 0%, rgba(249,220,200,0.92) 45%)" }}
        >
          <button onClick={onAsk} className="w-full h-12 rounded-full bg-brand text-white text-sm font-semibold shadow-ai">Ask Nouri</button>
          <button onClick={onSkip} className="h-10 px-4 text-sm font-medium text-[#7A2E0A]">Go to my day</button>
        </div>
      </div>
    </div>
  );
}

/* First time someone opens the coach */
export function NouriIntro({ onStart }) {
  const points = [
    [Camera, "Snap or describe a meal", "I’ll draft the foods, portions and calories."],
    [Check, "You check, then log", "Nothing is saved until you tap Log, and there’s always an undo."],
    [MessageCircle, "Ask me anything", "Cravings, training, energy. For medical questions, I’ll send you to your doctor."],
  ];
  return (
    <div className="px-5 pt-4 pb-6 flex flex-col items-center text-center">
      <div className="relative w-full flex justify-center">
        <div className="absolute bottom-2 w-44 h-44 rounded-full bg-[#FFE6D5]" aria-hidden="true" />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 120, damping: 14 }} className="relative">
          <NouriPose pose="wave" height={190} alt="Nouri waving hello" />
        </motion.div>
      </div>
      <h2 className="font-display text-2xl font-bold mt-3">
        Hi, I’m <span className="text-brand-ink">Nouri</span>
      </h2>
      <p className="text-sm text-muted-foreground mt-1.5 max-w-xs">Your AI food and fitness coach. I do the maths, you make the calls.</p>
      <ul className="w-full mt-5 space-y-2 text-left">
        {points.map(([Icon, t, s]) => (
          <li key={t} className="flex gap-3 rounded-2xl bg-card border border-border p-3">
            <span className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-brand-ink" /></span>
            <span>
              <span className="block text-sm font-semibold">{t}</span>
              <span className="block text-xs text-muted-foreground mt-0.5">{s}</span>
            </span>
          </li>
        ))}
      </ul>
      <button onClick={onStart} className="w-full h-12 mt-5 rounded-full bg-brand text-white text-sm font-semibold">Let’s start</button>
      <p className="text-[11px] text-muted-foreground mt-2.5">Calories are estimates. Nouri isn’t a substitute for medical advice.</p>
    </div>
  );
}
