import React from 'react';

/**
 * Reusable card component with consistent styling
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.style - Inline styles
 * @param {boolean} props.hover - Enable hover effects
 */
const Card = ({ 
  children, 
  className = '', 
  style = {}, 
  hover = false 
}) => {
  const baseClasses = `
    bg-white rounded-lg shadow-lg p-6 
    ${hover ? 'hover:shadow-xl transition-shadow duration-300' : ''}
    ${className}
  `;

  return (
    <div className={baseClasses} style={style}>
      {children}
    </div>
  );
};

export default Card;