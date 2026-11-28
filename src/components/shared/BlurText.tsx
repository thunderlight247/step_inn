"use client";
// Adapted from React Bits "BlurText" (reactbits.dev) — word-by-word blur-in,
// retuned to Step Inn's motion tokens (expo-out, 0.07s stagger).
import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** seconds between words */
  stagger?: number;
  delay?: number;
};

export default function BlurText({
  text,
  as: Tag = "h1",
  className = "",
  stagger = 0.07,
  delay = 0.1,
}: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block will-change-[filter,transform,opacity]"
          initial={reduce ? false : { filter: "blur(10px)", opacity: 0, y: -28 }}
          animate={{
            filter: ["blur(10px)", "blur(4px)", "blur(0px)"],
            opacity: [0, 0.6, 1],
            y: [-28, 4, 0],
          }}
          transition={{
            duration: 0.75,
            times: [0, 0.5, 1],
            delay: delay + i * stagger,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
