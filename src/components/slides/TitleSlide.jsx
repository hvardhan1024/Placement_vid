import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import Header from '../shared/Header';
import { fadeIn, scaleIn } from '../../utils/animations';
import { SLIDE_DURATIONS } from '../../utils/constants';

/**
 * Title/Introduction slide component
 * @param {Object} props - Component props
 * @param {string} props.collegeName - Name of the college
 * @param {string} props.departmentName - Name of the department
 */
const TitleSlide = ({ 
  collegeName = "RV College of Engineering",
  departmentName = "Department of MCA"
}) => {
  const frame = useCurrentFrame();
  
  const titleOpacity = fadeIn(frame, 0, 30);
  const titleScale = scaleIn(frame, 0, 30);
  const departmentOpacity = fadeIn(frame, 20, 30);
  const departmentScale = scaleIn(frame, 20, 30);

  return (
    <AbsoluteFill>
      {/* Background Gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 50%, #4A90E2 100%)',
        }}
      />
      
      {/* Header */}
      <Header opacity={fadeIn(frame, 10, 20)} />
      
      {/* Main Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-16">
        {/* College Name */}
        <h1 
          className="text-8xl font-bold mb-8 text-[#150056]"
          style={{
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
          }}
        >
          {collegeName}
        </h1>
        
        {/* Department Name */}
        <h2 
          className="text-5xl font-light text-[#4A90E2]"
          style={{
            opacity: departmentOpacity,
            transform: `scale(${departmentScale})`,
          }}
        >
          {departmentName}
        </h2>
        
        {/* Decorative Line */}
        <div 
          className="mt-12 h-1 bg-gradient-to-r from-[#150056] to-[#4A90E2] rounded-full"
          style={{
            width: `${Math.min(frame * 8, 400)}px`,
            opacity: fadeIn(frame, 40, 20),
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export default TitleSlide;