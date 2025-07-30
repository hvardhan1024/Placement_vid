import React from 'react';
import { AbsoluteFill } from 'remotion';
import imagesData from '../../data/images.json';

/**
 * Global header component with RVCE and Go Change World logos
 * @param {Object} props - Component props
 * @param {number} props.opacity - Header opacity for animations
 */
const Header = ({ opacity = 1 }) => {
  return (
    <AbsoluteFill style={{ zIndex: 100 }}>
      <div 
        className="absolute top-0 left-0 right-0 flex justify-between items-center p-8"
        style={{ opacity }}
      >
        {/* RVCE Logo - Top Left */}
        <div className="flex items-center">
          <img 
            src={imagesData.logos.rvce} 
            alt="RVCE Logo"
            className="h-20 w-20 object-contain"
          />
        </div>
        
        {/* Go Change World Logo - Top Right */}
        <div className="flex items-center">
          <img 
            src={imagesData.logos.goChangeWorld} 
            alt="Go Change the World"
            className="h-12 object-contain"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default Header;