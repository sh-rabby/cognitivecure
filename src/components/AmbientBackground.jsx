import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Brain, Sparkles, Leaf, HeartHandshake, Moon } from 'lucide-react';

const MOTIFS = [
  { Icon: Brain, top: '16%', left: '2.2%', size: 44, duration: 14, delay: 0 },
  { Icon: Sparkles, top: '30%', right: '2.5%', size: 36, duration: 12, delay: 1.5 },
  { Icon: Leaf, top: '52%', left: '2.5%', size: 40, duration: 16, delay: 0.8 },
  { Icon: HeartHandshake, top: '70%', right: '2.2%', size: 42, duration: 15, delay: 2.2 },
  { Icon: Moon, top: '86%', left: '2.8%', size: 34, duration: 13, delay: 1.1 },
];

export default function AmbientBackground({ enabled = true }) {
  const { scrollYProgress } = useScroll();
  const driftY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ y: driftY }}
      className="pointer-events-none fixed inset-0 z-[5] hidden 2xl:block overflow-hidden"
    >
      {MOTIFS.map(({ Icon, top, left, right, size, duration, delay }, idx) => (
        <motion.div
          key={idx}
          style={{ top, left, right }}
          animate={{
            y: [0, -10, 0],
            rotate: [0, idx % 2 === 0 ? 4 : -4, 0],
            opacity: [0.055, 0.09, 0.055],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute text-sage"
        >
          <Icon style={{ width: size, height: size }} strokeWidth={1.25} />
        </motion.div>
      ))}
    </motion.div>
  );
}
