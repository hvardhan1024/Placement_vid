import React from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * Global header component with RVCE and Go Change World logos
 * @param {Object} props - Component props
 * @param {number} props.opacity - Header opacity for animations
 */
const Header = ({ opacity = 1 }) => {
  return (
    <AbsoluteFill style={{ zIndex: 100 }}>
      <div
        className="absolute top-0 left-0 right-0 flex justify-between items-center p-10"
        style={{ opacity }}
      >
        {/* RVCE Logo - Top Left */}
        <div className="flex items-center">
          <img
            src="https://csitss.ieee-rvce.org/Logo3.png"
            alt="RVCE Logo"
            className="h-28 mt-3 ml-2  object-contain"
          />
        </div>

        {/* Go Change World Logo - Top Right */}
        <div className="flex items-center">
          <img
            src="https://www.husson.edu/international-students/ssmrv/go-change-the-world-gray.png"
            alt="Go Change the World"
            className="h-12 object-contain"
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default Header;