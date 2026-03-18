"use client";
import { motion, useInView } from "framer-motion";
import React from "react";

interface TimelineContentProps {
  children: React.ReactNode;
  animationNum: number;
  timelineRef: React.RefObject<HTMLElement | null>;
  customVariants?: any;
  as?: any;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  [key: string]: any;
}

export const TimelineContent = ({
  children,
  animationNum,
  timelineRef,
  customVariants,
  as = "div",
  className,
  ...props
}: TimelineContentProps) => {
  const Component = (motion as any)[as] || motion.div;
  
  // Create a Fallback ref if none provided, though AboutSection3 provides one
  const internalRef = React.useRef(null);
  const activeRef = timelineRef || internalRef;
  
  const isInView = useInView(activeRef, { once: true, margin: "-100px" });

  return (
    <Component
      variants={customVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={animationNum}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};
