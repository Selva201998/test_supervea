"use client";

import { motion, useAnimationFrame } from "motion/react";
import React, { useRef } from "react";

type CircularMotionProps = {
  radius?: number;
  speed?: number;
  children: React.ReactNode[];
};

const DEFAULT_RADIUS = 320;
const DEFAULT_SPEED = 0.01;
const FULL_CIRCLE = 2 * Math.PI;
const CONTAINER_PADDING = 200;

// extracted timing constants
const TIME_SCALE = 100;
const TRANSITION_DELAY_STEP = 0.1;
const TRANSITION_DURATION = 0.5;

export default function CircularMotion({
  radius = DEFAULT_RADIUS,
  speed = DEFAULT_SPEED,
  children,
}: CircularMotionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const count = children.length;
   const rotationRef = useRef(0)
  const lastTimeRef = useRef(0)

  //   useAnimationFrame((t) => {
  //     const container = containerRef.current;
  //     if (!container) {
  //       return;
  //     }

  //     const nodes = container.children;
  //     const timeOffset = (t * speed) / TIME_SCALE;

  //     for (let i = 0; i < nodes.length; i++) {
  //       const angle = timeOffset + (i * FULL_CIRCLE) / count;
  //       const x = radius * Math.cos(angle);
  //       const y = radius * Math.sin(angle);

  //       const el = nodes[i] as HTMLElement;
  //       el.style.transform = `translate(${x}px, ${y}px)`;
  //     }
  //   });

 useAnimationFrame((t) => {
    const container = containerRef.current
    if (!container) return

    if (lastTimeRef.current !== 0 && speed !== 0) {
      const delta = t - lastTimeRef.current
     rotationRef.current += delta * speed * 0.01 
    }
    lastTimeRef.current = t

    const nodes = container.children
    const currentRotation = rotationRef.current

    for (let i = 0; i < nodes.length; i++) {
      const angle = currentRotation + (i * FULL_CIRCLE) / count
      const x = radius * Math.cos(angle)
      const y = radius * Math.sin(angle)

      const el = nodes[i] as HTMLElement
      el.style.transform = `translate(${x}px, ${y}px)`
    }
  })


  return (
    <div
      className="absolute top-1/2 left-1/2 flex items-center justify-center"
      ref={containerRef}
      style={{
        // center the container by translating -50%,-50% so its center matches parent center
        transform: "translate(-50%, -50%)",
        width: radius * 2 + CONTAINER_PADDING,
        height: radius * 2 + CONTAINER_PADDING,
      }}
    >
      {React.Children.toArray(children).map((child, index) => {
        const childKey =
          React.isValidElement(child) && child.key != null
            ? String(child.key)
            : `cm-${index}`;

        return (
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="-translate-x-1/2 -translate-y-1/2 pointer-events-auto absolute top-1/2 left-1/2"
            initial={{ opacity: 0, scale: 0.6 }}
            key={childKey}
            transition={{
              delay: index * TRANSITION_DELAY_STEP,
              duration: TRANSITION_DURATION,
            }}
          >
            {child}
          </motion.div>
        );
      })}
    </div>
  );
}
