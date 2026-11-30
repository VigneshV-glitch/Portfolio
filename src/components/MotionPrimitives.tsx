import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

// Apple-inspired natural deceleration curve
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const EDITORIAL_VIEWPORT = {
  once: true,
  amount: 0.12,
} as const;

interface EditorialRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Restrained editorial reveal for section headings, copy, and focal blocks.
 */
export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  delay = 0,
  yOffset = 16,
  duration = 0.56,
  immediate = false,
  className = '',
  ...props
}) => {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: yOffset }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface EditorialStaggerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
}

/**
 * Coordinates subtle staggered reveals across related items.
 */
export const EditorialStaggerGroup: React.FC<EditorialStaggerProps> = ({
  children,
  staggerDelay = 0.06,
  delayChildren = 0.04,
  className = '',
  ...props
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={EDITORIAL_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface EditorialStaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  yOffset?: number;
}

export const EditorialStaggerItem: React.FC<EditorialStaggerItemProps> = ({
  children,
  yOffset = 16,
  className = '',
  ...props
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: EDITORIAL_EASE,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
