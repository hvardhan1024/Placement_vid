import { interpolate, Easing } from 'remotion';

/**
 * Creates a fade-in animation
 * @param {number} frame - Current frame
 * @param {number} startFrame - Frame to start animation
 * @param {number} duration - Duration in frames
 * @returns {number} Opacity value
 */
export const fadeIn = (frame, startFrame = 0, duration = 30) => {
  return interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
};

/**
 * Creates a slide-in from left animation
 * @param {number} frame - Current frame
 * @param {number} startFrame - Frame to start animation
 * @param {number} duration - Duration in frames
 * @returns {number} X position value
 */
export const slideInLeft = (frame, startFrame = 0, duration = 30) => {
  return interpolate(
    frame,
    [startFrame, startFrame + duration],
    [-100, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
};

/**
 * Creates a slide-in from right animation
 * @param {number} frame - Current frame
 * @param {number} startFrame - Frame to start animation
 * @param {number} duration - Duration in frames
 * @returns {number} X position value
 */
export const slideInRight = (frame, startFrame = 0, duration = 30) => {
  return interpolate(
    frame,
    [startFrame, startFrame + duration],
    [100, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
};

/**
 * Creates a scale animation
 * @param {number} frame - Current frame
 * @param {number} startFrame - Frame to start animation
 * @param {number} duration - Duration in frames
 * @returns {number} Scale value
 */
export const scaleIn = (frame, startFrame = 0, duration = 30) => {
  return interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0.8, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
};

/**
 * Creates a counter animation
 * @param {number} frame - Current frame
 * @param {number} startFrame - Frame to start animation
 * @param {number} duration - Duration in frames
 * @param {number} targetValue - Target number value
 * @returns {number} Current count value
 */
export const countUp = (frame, startFrame = 0, duration = 60, targetValue = 100) => {
  return Math.floor(
    interpolate(
      frame,
      [startFrame, startFrame + duration],
      [0, targetValue],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      }
    )
  );
};

/**
 * Creates infinite scroll animation
 * @param {number} frame - Current frame
 * @param {number} speed - Speed multiplier
 * @param {number} containerWidth - Width of container
 * @returns {number} X position value
 */
export const infiniteScroll = (frame, speed = 1, containerWidth = 1920) => {
  return interpolate(
    frame % (containerWidth / speed),
    [0, containerWidth / speed],
    [0, -containerWidth],
    {
      extrapolateLeft: 'extend',
      extrapolateRight: 'extend',
    }
  );
};