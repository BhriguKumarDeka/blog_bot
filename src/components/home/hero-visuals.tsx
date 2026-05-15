"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Mail, Clock, type LucideIcon } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
const ORBIT_DURATION = 18;
const orbitIcons: { Icon: LucideIcon; angleDeg: number }[] = [
  { Icon: Shield, angleDeg: 0 },
  { Icon: Mail, angleDeg: 120 },
  { Icon: Clock, angleDeg: 240 },
];
function posOnCircle(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  const left = Math.round((50 + 50 * Math.sin(rad)) * 100) / 100;
  const top = Math.round((50 - 50 * Math.cos(rad)) * 100) / 100;
  return { left: `${left}%`, top: `${top}%` };
}
export function HeroVisuals() {
  return (
    <AnimatedSection
      className="relative flex items-center justify-center min-h-[600px] w-full"
      delay={0.15}
    >
      <div className="absolute inset-0 z-0 scale-125 rounded-full bg-accent/5 blur-3xl" />
      <div className="relative z-10">
        {/* Side buttons */}
        <div className="absolute left-[-3px] top-[110px] h-[40px] w-[6px] rounded-l-sm bg-slate-800 dark:bg-slate-700" />
        <div className="absolute left-[-3px] top-[165px] h-[40px] w-[6px] rounded-l-sm bg-slate-800 dark:bg-slate-700" />
        <div className="absolute right-[-3px] top-[140px] h-[50px] w-[6px] rounded-r-sm bg-slate-800 dark:bg-slate-700" />
        {/* Phone body */}
        <div className="relative flex h-[640px] w-[310px] flex-col items-center justify-center rounded-[3rem] border-10 border-slate-900 bg-white shadow-2xl dark:border-slate-800">
          <div className="absolute top-2 left-1/2 z-10 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-slate-900 dark:bg-slate-800" />
          <div className="absolute top-[15px] left-1/2 z-20 ml-[30px] h-[8px] w-[8px] -translate-x-1/2 rounded-full bg-slate-700 dark:bg-slate-600" />
          {/* Screen*/}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
            }}
            className="relative h-60 w-60 drop-shadow-xl"
          >
            <Image
              src="/hero/basket-tick.png"
              alt="Task Complete"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </div>
      </div>
      <div className="absolute z-30 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px]">
        <div className="absolute inset-0 rounded-full" />
        <motion.div
          className="relative h-full w-full"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: ORBIT_DURATION,
            ease: "linear",
          }}
        >
          {orbitIcons.map(({ Icon, angleDeg }) => {
            const pos = posOnCircle(angleDeg);
            return (
              <div
                key={angleDeg}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: pos.left, top: pos.top }}
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    repeat: Infinity,
                    duration: ORBIT_DURATION,
                    ease: "linear",
                  }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/70 text-white shadow-xl backdrop-blur-sm"
                >
                  <Icon className="h-12 w-12" strokeWidth={1.5} />
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
      <div className="absolute z-5 h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] rounded-full" />
    </AnimatedSection>
  );
}
