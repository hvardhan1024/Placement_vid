import React from 'react';
import { useCurrentFrame } from 'remotion';
import { countUp } from '../../utils/animations';

/**
 * Animated counter component
 * @param {Object} props - Component props
 * @param {number} props.target - Target number to count to
 * @param {string} props.suffix - Text to append after number
 * @param {number} props.startFrame - Frame to start animation
 * @param {number} props.duration - Animation duration in frames
 * @param {string} props.className - CSS classes
 */
const AnimatedCounter = ({ 
  target, 
  suffix = '', 
  startFrame = 0, 
  duration = 60,
  className = ''
}) => {
  const frame = useCurrentFrame();
  const currentValue = countUp(frame, startFrame, duration, target);
  
  return (
    <span className={className}>
      {currentValue}{suffix}
    </span>
  );
};

export default AnimatedCounter;