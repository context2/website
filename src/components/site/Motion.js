import React from 'react';
import { LazyMotion, MotionConfig } from 'motion/react';

const features = () => import('./motionFeatures').then((m) => m.default);

// Motion for the company pages: features load lazily, and a visitor who asks for reduced motion gets none.
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 380, damping: 34 }}>{children}</MotionConfig>
    </LazyMotion>
  );
}
